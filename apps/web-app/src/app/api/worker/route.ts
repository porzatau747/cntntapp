import { NextResponse } from 'next/server';

export const maxDuration = 60; // Allow up to 60s for Vercel Hobby

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("QStash Worker processing:", body);

    const { action, chatId, prompt, template, imageLayout } = body;

    if (action === 'generate') {
      const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
      
      // Call the existing generate-content route
      const genRes = await fetch(`${baseUrl}/api/generate-content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ template, prompt, imageLayout }),
      });

      if (!genRes.ok) {
        throw new Error(`Generation failed with status ${genRes.status}`);
      }

      const genData = await genRes.json();
      const content = genData.result || JSON.stringify(genData);

      // Send the result back to Telegram
      const tgToken = process.env.TELEGRAM_BOT_TOKEN;
      if (tgToken && chatId) {
        await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `✅ **คอนเทนต์ร่างเสร็จแล้ว!**\n\n\`\`\`json\n${content}\n\`\`\`\n\nคุณต้องการโพสต์ลง Facebook หรือไม่?`,
            parse_mode: 'Markdown',
            reply_markup: {
              inline_keyboard: [
                [{ text: "👍 Approve (โพสต์เลย)", callback_data: `approve_${Date.now()}` }],
                [{ text: "👎 Reject (ยกเลิก)", callback_data: "reject" }]
              ]
            }
          })
        });
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (e) {
    console.error("Error in QStash worker:", e);
    
    // Attempt to notify user of failure
    try {
      const body = await req.json().catch(() => ({}));
      if (body.chatId && process.env.TELEGRAM_BOT_TOKEN) {
        await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: body.chatId,
            text: `❌ เกิดข้อผิดพลาดในการสร้างคอนเทนต์: ${e}`
          })
        });
      }
    } catch (ignore) {}

    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
