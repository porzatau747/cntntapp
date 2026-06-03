import TelegramBot from 'node-telegram-bot-api';

export async function sendDashboard(chatId, token, topPosts) {
  const bot = new TelegramBot(token, { polling: false });
  let message = `📊 *TOP 5 โพสต์ไอทีที่ปังที่สุดเมื่อวาน* 📊\n\n`;

  topPosts.forEach((post, index) => {
    message += `*${index + 1}. ${post.competitor}*\n`;
    message += `หัวข้อ: "${post.content}"\n\n`;
    message += `*การวิเคราะห์จาก AI:*\n${post.analysis}\n`;
    message += `--------------------\n`;
  });

  try {
    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    console.log("[Notifier] Telegram dashboard sent successfully.");
  } catch (error) {
    console.error("[Notifier] Failed to send Telegram message:", error.message);
  }
}
