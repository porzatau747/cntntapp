import dotenv from 'dotenv';
dotenv.config();

import { COMPETITORS, calculateScore } from './src/config.js';
import { scrapePosts } from './src/scraper.js';
import { analyzePosts } from './src/analyzer.js';
import { sendDashboard } from './src/notifier.js';

async function main() {
  console.log("Starting AI Competitor Monitor...");
  
  // 1. Scrape
  const posts = await scrapePosts(COMPETITORS);
  
  // 2. Score & Sort
  const scoredPosts = posts.map(p => ({ 
    ...p, 
    score: calculateScore(p.likes, p.comments, p.shares) 
  }));
  scoredPosts.sort((a, b) => b.score - a.score);
  
  // 3. Pick Top 5
  const top5 = scoredPosts.slice(0, 5);
  console.log(`[Main] Selected top ${top5.length} posts based on score.`);
  
  // 4. Analyze
  const analyzedPosts = await analyzePosts(top5);
  
  // 5. Notify
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const token = process.env.TELEGRAM_BOT_TOKEN;
  
  if (!chatId || !token) {
    console.warn("[Main] Telegram credentials not found in .env. Skipping notification.");
  } else {
    await sendDashboard(chatId, token, analyzedPosts);
  }
  
  console.log("AI Competitor Monitor finished successfully.");
}

main().catch(console.error);
