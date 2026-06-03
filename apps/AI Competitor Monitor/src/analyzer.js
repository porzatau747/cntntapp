import { GoogleGenAI } from '@google/genai';

export async function analyzePosts(topPosts) {
  // Use Gemini API through the new @google/genai SDK
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  let analyzed = [];

  for (const post of topPosts) {
    console.log(`[Analyzer] Analyzing post from ${post.competitor}...`);
    const prompt = `Analyze this competitor Facebook post:
Competitor: ${post.competitor}
Post: "${post.content}"
Likes: ${post.likes}, Comments: ${post.comments}, Shares: ${post.shares}

Please extract and answer the following in Thai. Use clear formatting.
1. Hook: ประโยคเปิดคืออะไร
2. Content Type: (ขายตรง, มีม, ความรู้, เปรียบเทียบ, รีวิว, ข่าว)
3. Pain Point: โจทย์หรือปัญหาที่คนสนใจคืออะไร
4. Trigger: อะไรทำให้คนแชร์หรือคอมเมนต์
5. แนวทางทำกับ Advice: แปลงโพสต์นี้ให้เหมาะกับร้าน "Advice สาขาสามร้อยยอด" โดยไม่ลอกมาตรงๆ ให้ออกมาน่าสนใจ`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      analyzed.push({
        ...post,
        analysis: response.text
      });
      console.log(`[Analyzer] Successfully analyzed post from ${post.competitor}.`);
    } catch (e) {
      console.error(`[Analyzer] AI Analysis error for post from ${post.competitor}:`, e.message);
      analyzed.push({ ...post, analysis: "AI Analysis failed." });
    }
  }
  return analyzed;
}
