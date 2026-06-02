import { chromium } from 'playwright';

export async function scrapePosts(competitors) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  let allPosts = [];

  for (const comp of competitors) {
    try {
      console.log(`[Scraper] Navigating to ${comp.name} (${comp.url})...`);
      await page.goto(comp.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(5000); 
      
      // Mocked extraction for demonstration; requires actual FB selectors
      // In reality, you will extract text, likes, comments, shares, date
      const posts = await page.evaluate(() => {
        return [
          { content: "งบ 15,000 เล่น GTA VI ได้ไหม", likes: 3200, comments: 420, shares: 110, date: new Date().toISOString() },
          { content: "SSD เต็ม เครื่องช้า จริงไหม", likes: 2900, comments: 190, shares: 160, date: new Date().toISOString() }
        ];
      });

      posts.forEach(p => {
        allPosts.push({ ...p, competitor: comp.name });
      });
      console.log(`[Scraper] Found ${posts.length} posts for ${comp.name}.`);

    } catch (e) {
      console.error(`[Scraper] Error scraping ${comp.name}:`, e.message);
    }
  }

  await browser.close();
  return allPosts;
}
