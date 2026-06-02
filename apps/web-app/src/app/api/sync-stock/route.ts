import { NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";
import * as fs from "fs/promises";
import * as path from "path";
import { buildInventoryFromWorkbooks } from "../../../services/inventory";
import { updatePlannerState } from "../../../services/storage";

const execFileAsync = promisify(execFile);
const STOCK_SYNC_TIMEOUT_MS = 5 * 60 * 1000;

function getWorkspaceRoot() {
  let rootPath = process.cwd();
  if (rootPath.includes("apps") && rootPath.includes("web-app")) {
    rootPath = path.resolve(process.cwd(), "../../");
  }
  return rootPath;
}

async function runStockScraper(rootPath: string) {
  const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
  await execFileAsync(npmCommand, ["run", "sync:stock"], {
    cwd: rootPath,
    timeout: STOCK_SYNC_TIMEOUT_MS,
    maxBuffer: 1024 * 1024 * 10
  });
}

export async function POST() {
  try {
    const rootPath = getWorkspaceRoot();
    const scraperScript = path.join(rootPath, "apps", "scraping-worker", "src", "stock-scraper.ts");

    await fs.access(scraperScript);
    console.log("Running Playwright stock scraper:", scraperScript);
    await runStockScraper(rootPath);

    const stockPath = path.join(rootPath, "data", "stock.xlsx");
    const pricePath = path.join(rootPath, "data", "prices.xlsx");
    
    const stockBuffer = await fs.readFile(stockPath);
    const priceBuffer = await fs.readFile(pricePath);

    const { inventory, summary } = buildInventoryFromWorkbooks(
      stockBuffer.buffer,
      priceBuffer.buffer,
      "Auto-Synced Stock",
      "Auto-Synced Prices"
    );

    const state = await updatePlannerState((current) => ({
      ...current,
      inventory,
      summary,
      analysis: null,
      weeklyPlan: []
    }));

    return NextResponse.json(state);
  } catch (error: unknown) {
    console.error("Sync stock error:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
