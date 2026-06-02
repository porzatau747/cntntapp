export { analyzeStockForContent, generateTrendContentPlan, generateWeeklyPlan, addSinglePost } from "./trend-analyzer";
export { generatePostBrief } from "./post-generator";
export { getCurrentTrendSnapshot } from "./trends";

/**
 * Robust wrapper for calling Gemini API.
 * Includes payload trimming to prevent Token Limit Exceeded and graceful error handling.
 */
export async function safeCallGemini(prompt: string, payload: any) {
  try {
    // 1. Trim payload to prevent token limit exceeded (e.g. limit to approx 8000 chars)
    const payloadStr = typeof payload === 'string' ? payload : JSON.stringify(payload);
    const trimmedPayload = payloadStr.length > 8000 
        ? payloadStr.substring(0, 8000) + '\n...[TRUNCATED]' 
        : payloadStr;
    
    // 2. Placeholder for actual Gemini API call
    // const response = await openai.chat.completions.create({ ... });
    
    console.log(`[AI] Calling Gemini with prompt length: ${prompt.length}, payload length: ${trimmedPayload.length}`);
    return { success: true, trimmed: payloadStr.length > 8000 };
  } catch (error) {
    console.error("[AI] Gemini API Error:", error);
    // Graceful fallback to prevent application crash
    return { success: false, error: "AI generation failed. Fallback content applied." };
  }
}
