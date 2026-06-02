import { launch } from 'cloakbrowser';
import fs from 'fs/promises';
import path from 'path';

const urls = [
    "https://www.facebook.com/comcraft.ds?locale=th_TH",
    "https://www.facebook.com/ExtremeITReview",
    "https://www.facebook.com/notebookspec",
    "https://www.facebook.com/overclockzonefanpage",
    "https://www.facebook.com/CPUCore2Duo"
];

async function scrapeFb() {
    const results: Record<string, any> = {};
    console.log("[*] Launching CloakBrowser...");
    
    // Launch CloakBrowser which patches Chromium fingerprints natively
    const browser = await launch({ headless: true });
    
    // Set a realistic viewport and locale, CloakBrowser handles the rest natively
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: "th-TH"
    });
    
    const page = await context.newPage();
    
    for (const url of urls) {
        try {
            console.log(`\n[*] Navigating to ${url} ...`);
            
            // Go to page and wait for it to load
            await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
            
            // Wait 5 seconds to let Facebook's React components render
            await page.waitForTimeout(5000);
            
            let title = "Unknown Title";
            let h1Texts: string[] = [];
            let bodyText = "No content found";
            
            try {
                title = await page.title();
            } catch (e: any) {
                console.warn(`[-] Warning: Failed to get title for ${url}: ${e.message}`);
            }

            try {
                // Get all H1 tags (usually contains the page name)
                const h1Elements = await page.locator("h1").all();
                for (const el of h1Elements) {
                    const text = await el.innerText();
                    if (text.trim()) h1Texts.push(text);
                }
            } catch (e: any) {
                console.warn(`[-] Warning: Failed to get H1 for ${url}: ${e.message}`);
            }
            
            try {
                // Get the main text content, truncating to avoid massive logs
                const mainContentLoc = page.locator("div[role='main']");
                if (await mainContentLoc.count() > 0) {
                    bodyText = await mainContentLoc.first().innerText();
                } else {
                    bodyText = await page.locator("body").innerText();
                }
            } catch (e: any) {
                console.warn(`[-] Warning: Failed to get body text for ${url}: ${e.message}`);
            }
            
            // Clean up and truncate the text
            bodyText = bodyText ? bodyText.replace(/\s+/g, ' ').trim() : "";
            const snippet = bodyText.length > 500 ? bodyText.substring(0, 500) + "..." : bodyText;
            
            results[url] = {
                title: title,
                h1: h1Texts,
                snippet: snippet
            };
            
            console.log(`[+] Title: ${title}`);
            console.log(`[+] H1: ${JSON.stringify(h1Texts)}`);
            console.log(`[+] Content Snippet: ${snippet.substring(0, 150)}...`);
            
        } catch (e: any) {
            console.error(`[-] Error scraping ${url}: ${e.message}`);
            results[url] = { error: e.message };
        }
    }
    
    await browser.close();
    
    // Save to JSON file for later use in the data folder
    const dataDir = path.join(process.cwd(), '..', '..', 'data');
    try {
        await fs.mkdir(dataDir, { recursive: true });
    } catch(e) {}
    
    const outputPath = path.join(dataDir, 'fb_scraping_results.json');
    await fs.writeFile(outputPath, JSON.stringify(results, null, 4), "utf-8");
    console.log(`\n[*] Scraping complete. Results saved to ${outputPath}`);
}

scrapeFb().catch(console.error);
