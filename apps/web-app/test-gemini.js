require("dotenv").config({ path: ".env.local" });

async function test() {
  const models = ["gemini-2.5-pro", "gemini-2.0-flash", "gemini-2.5-flash", "gemini-flash-latest", "gemini-pro-latest"];
  const apiKey = process.env.GEMINI_API_KEY;

  for (const model of models) {
    console.log(`\nTesting model natively: ${model}`);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Hi" }] }]
        })
      });
      const data = await res.json();
      if (!res.ok) {
        console.error(`FAILED with ${model}:`, data.error.message.substring(0, 150) + '...');
      } else {
        console.log(`SUCCESS with ${model}:`, data.candidates[0].content.parts[0].text);
      }
    } catch (e) {
      console.error(`FETCH ERROR with ${model}:`, e.message);
    }
  }
}

test();






