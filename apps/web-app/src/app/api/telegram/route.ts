import { NextResponse } from 'next/server';
import { Client } from "@upstash/qstash";
import { publishToFacebookPage } from "../../../lib/facebook";

const qstashClient = new Client({
  token: process.env.QSTASH_TOKEN || "",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Received Telegram Webhook:", JSON.stringify(body, null, 2));

    const tgToken = process.env.TELEGRAM_BOT_TOKEN;

    // 1. Handle Callback Queries (Button Clicks)
    if (body.callback_query) {
      const callbackQuery = body.callback_query;
      const data = callbackQuery.data;
      const chatId = callbackQuery.message.chat.id;
      const messageId = callbackQuery.message.message_id;

      if (data.startsWith('approve_')) {
        // Extract content from message
        const text = callbackQuery.message.text;
        
        try {
          // Attempt to extract the JSON block
          let postContent = text;
          const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[1]);
            // Format for FB Post
            postContent = `${parsed.topic || ''}\n\n${parsed.hook || ''}\n\n${parsed.insight || parsed.contextAndTrend || ''}\n\n${parsed.promotion || ''}\n${parsed.cta || ''}`.replace(/\n\n+/g, '\n\n').trim();
          } else {
            // Fallback to raw text, stripping the prefix
            postContent = text.replace('✅ **คอนเทนต์ร่างเสร็จแล้ว!**', '').replace('คุณต้องการโพสต์ลง Facebook หรือไม่?', '').trim();
          }

          await publishToFacebookPage(postContent);
          
          // Update Telegram message
          if (tgToken) {
            await fetch(`https://api.telegram.org/bot${tgToken}/editMessageText`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                message_id: messageId,
                text: `${text}\n\n🚀 **โพสต์ลง Facebook สำเร็จแล้ว!**`
              })
            });
          }
        } catch (err: any) {
          console.error("Facebook publish error:", err);
          if (tgToken) {
            await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: chatId, text: `❌ โพสต์ไม่สำเร็จ: ${err.message}` })
            });
          }
        }
      } else if (data === 'reject') {
        if (tgToken) {
          await fetch(`https://api.telegram.org/bot${tgToken}/editMessageText`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              message_id: messageId,
              text: `${callbackQuery.message.text}\n\n❌ **ยกเลิกการโพสต์แล้ว**`
            })
          });
        }
      }
      return NextResponse.json({ status: "ok" });
    }

    // 2. Handle Text Messages
    if (body.message && body.message.text) {
      const chatId = body.message.chat.id;
      const text = body.message.text;

      // Only respond to authorized chat ID if set
      if (process.env.TELEGRAM_CHAT_ID && String(chatId) !== process.env.TELEGRAM_CHAT_ID) {
        return NextResponse.json({ status: "unauthorized" }, { status: 403 });
      }

      if (text.startsWith('/create')) {
        const parts = text.split(' ');
        const prompt = parts.slice(1).join(' ') || 'ทิปส์ไอที'; // Default to "ทิปส์ไอที" if no prompt provided

        const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
        
        // Send a job to QStash to process the generation in the background
        await qstashClient.publishJSON({
          url: `${baseUrl}/api/worker`,
          body: {
            action: 'generate',
            chatId: chatId,
            prompt: prompt,
            template: 'ทิปส์ไอที / แก้ปัญหาคอม',
            imageLayout: 'อัลบั้ม 5 ภาพ (2 บน, 3 ล่าง)'
          },
        });

        // Acknowledge Telegram quickly
        const tgToken = process.env.TELEGRAM_BOT_TOKEN;
        if (tgToken) {
          await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              text: `⏳ กำลังสร้างคอนเทนต์หัวข้อ: "${prompt}"... (อาจใช้เวลาประมาณ 10-30 วินาที)`
            })
          });
        }
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (e) {
    console.error("Error in Telegram Webhook:", e);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
