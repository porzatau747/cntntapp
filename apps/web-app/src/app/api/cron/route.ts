import { NextResponse } from 'next/server';
import { Client } from "@upstash/qstash";

const qstashClient = new Client({
  token: process.env.QSTASH_TOKEN || "",
});

export async function GET(req: Request) {
  try {
    // Basic security to ensure this is called by Vercel Cron
    const authHeader = req.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
    
    // Pick a random template or follow a schedule logic. 
    // Here we'll default to "ทิปส์ไอที / แก้ปัญหาคอม" for daily cron
    const defaultTemplate = "ทิปส์ไอที";
    const defaultLayout = "อัลบั้ม 5 ภาพ (2 บน, 3 ล่าง)";
    const defaultPrompt = "เรื่องน่ารู้ไอทีประจำวัน"; // Prompt for AI to generate a random IT tip
    
    // Publish to QStash worker
    await qstashClient.publishJSON({
      url: `${baseUrl}/api/worker`,
      body: {
        action: 'generate',
        chatId: process.env.TELEGRAM_CHAT_ID || "", 
        prompt: defaultPrompt,
        template: defaultTemplate,
        imageLayout: defaultLayout
      },
    });

    return NextResponse.json({ status: "cron triggered successfully" });
  } catch (e) {
    console.error("Error in cron route:", e);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
