"use client";
import { useState } from "react";
import Link from "next/link";
import { cleanAIResult, parseAIJsonResult, joinPromptLines } from "../../utils/aiResult";

export default function ContentCreatorApp() {
  const [template, setTemplate] = useState("ทิปส์ไอที");
  const [imageLayout, setImageLayout] = useState("album5");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate-content", {
        method: "POST",
        body: JSON.stringify({ template, prompt, imageLayout })
      });
      const data = await res.json();
      let finalResult = data.result;
      
      if (!res.ok || data.error) {
        setResult(`เกิดข้อผิดพลาดจากระบบ AI: ${data.error || "ไม่ทราบสาเหตุ"}`);
        return;
      }
      
      if (!finalResult) {
        finalResult = "เกิดข้อผิดพลาดในการสร้างคอนเทนต์";
      }

      // Clean up markdown fences if present
      finalResult = cleanAIResult(finalResult);
      
      setResult(finalResult);
    } catch (e) {
      setResult("Error generating content");
    } finally {
      setLoading(false);
    }
  }

  function renderResult(res: string) {
    if (!res) return null;
    
    if (template === "free-text") {
      return <p style={{ whiteSpace: "pre-wrap", padding: "16px", background: "rgba(0,0,0,0.4)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>{res}</p>;
    }
    
    try {
      const parsed = parseAIJsonResult<any>(res);
      if (!parsed) return <p style={{ whiteSpace: "pre-wrap" }}>{res}</p>;
      let promptText = "";
      let uiDisplay = null;

      if (parsed.promotion) {
        // โปรโมชัน template
        promptText = `${parsed.intro}
หัวข้อ: ${parsed.topic}
Hook: ${parsed.hook}
ขยี้ปัญหา/เทรนด์: ${parsed.contextAndTrend}
โปรโมชัน: ${parsed.promotion}
Call to Action: ${parsed.cta}
Visual Direction: ${parsed.visualDirection || ''}

${parsed.layout || ''}

${parsed.imagePrompts ? `รายละเอียดภาพ (Image Prompts):\n${joinPromptLines(parsed.imagePrompts)}` : ''}`;
        
        uiDisplay = (
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "16px", borderRadius: "12px", fontSize: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p><strong>หัวข้อ:</strong> {parsed.topic}</p>
            <p><strong>Hook:</strong> {parsed.hook}</p>
            <p><strong>โปรโมชัน:</strong> {parsed.promotion}</p>
            <p><strong>Visual Direction:</strong> {parsed.visualDirection}</p>
            {parsed.imagePrompts && (
              <div style={{ marginTop: "8px" }}>
                <strong>รูปแบบภาพ:</strong> {parsed.imagePrompts.length} ภาพ
              </div>
            )}
          </div>
        );
      } else if (parsed.considerations) {
        // เลือกซื้อสินค้า template
        promptText = `${parsed.intro}
หัวข้อ: ${parsed.topic}
กลุ่มเป้าหมาย: ${parsed.targetAudience}
ข้อพิจารณา:
${Array.isArray(parsed.considerations) ? parsed.considerations.map((c: string) => `- ${c}`).join('\n') : parsed.considerations}
สรุปคำแนะนำ: ${parsed.recommendations}
Hook: ${parsed.hook}
Visual Direction: ${parsed.visualDirection || ''}

${parsed.layout || ''}

${parsed.imagePrompts ? `รายละเอียดภาพ (Image Prompts):\n${joinPromptLines(parsed.imagePrompts)}` : ''}`;
        
        uiDisplay = (
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "16px", borderRadius: "12px", fontSize: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p><strong>หัวข้อ:</strong> {parsed.topic}</p>
            <p><strong>กลุ่มเป้าหมาย:</strong> {parsed.targetAudience}</p>
            <p><strong>ข้อพิจารณา:</strong> {Array.isArray(parsed.considerations) ? parsed.considerations.length : 0} ข้อ</p>
            <p><strong>สรุปคำแนะนำ:</strong> {parsed.recommendations}</p>
            {parsed.imagePrompts && (
              <div style={{ marginTop: "8px" }}>
                <strong>รูปแบบภาพ:</strong> {parsed.imagePrompts.length} ภาพ
              </div>
            )}
          </div>
        );
      } else {
        // ทิปส์ไอที template
        promptText = `${parsed.intro}
หัวข้อ: ${parsed.topic}
Pain Point: ${parsed.painPoint}
Insight: ${parsed.insight}
Bridge Content:
- Meme: ${parsed.bridgeContent?.meme}
- Useful: ${parsed.bridgeContent?.useful}
- Product: ${parsed.bridgeContent?.product}
Hook: ${parsed.hook}
Meme Angle: ${parsed.memeAngle}
แตกคอนเทนต์: ${parsed.contentBreakdown}
Visual Direction: ${parsed.visualDirection}

${parsed.layout}

${parsed.imagePrompts ? `รายละเอียดภาพ (Image Prompts):\n${joinPromptLines(parsed.imagePrompts)}` : ''}`;
        
        uiDisplay = (
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "16px", borderRadius: "12px", fontSize: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p><strong>หัวข้อ:</strong> {parsed.topic}</p>
            <p><strong>Pain Point:</strong> {parsed.painPoint}</p>
            <p><strong>Insight:</strong> {parsed.insight}</p>
            <p><strong>Visual Direction:</strong> {parsed.visualDirection}</p>
            {parsed.imagePrompts && (
              <div style={{ marginTop: "8px" }}>
                <strong>รูปแบบภาพ:</strong> {parsed.imagePrompts.length} ภาพ
              </div>
            )}
          </div>
        );
      }

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {uiDisplay}
          <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "4px" }}>โครงสร้าง Prompt ฉบับเต็ม:</p>
          <pre style={{ whiteSpace: "pre-wrap", background: "rgba(0,0,0,0.6)", color: "#a5f3fc", padding: "16px", borderRadius: "12px", fontSize: "13px", border: "1px solid rgba(34,211,238,0.2)", fontFamily: "monospace" }}>
            {promptText}
          </pre>
          <button 
            className="secondaryButton" 
            onClick={() => {
              navigator.clipboard.writeText(promptText);
              alert("คัดลอก Prompt เรียบร้อยแล้ว!");
            }}
            style={{ alignSelf: "flex-start", marginTop: "8px" }}
          >
            📋 คัดลอก Prompt ไปเจนภาพ
          </button>
        </div>
      );
    } catch {
      return <p style={{ whiteSpace: "pre-wrap" }}>{res}</p>;
    }
  }

  return (
    <div className="appPage">
      <nav className="topNav">
        <Link href="/">แผนจากสต็อก</Link>
        <Link href="/trend-planner">แผนจากเทรนด์</Link>
        <Link href="/promotion-combo">Promotion Combo</Link>
        <Link className="activeNav" href="/content-creator">สร้างคอนเทนต์ด้วย AI</Link>
        <Link href="/guide">คู่มือการใช้งาน</Link>
      </nav>
      <header className="appHero">
        <div>
          <h1>AI Content Creator</h1>
          <p className="intro">สร้างคอนเทนต์ด้วย AI ผ่าน Template แบบรวดเร็ว หรือพิมพ์สั่งอย่างอิสระ</p>
        </div>
      </header>
      <section className="gridTwo">
        <div className="panel stepPanel">
          <div className="fileInput">
            <label>รูปแบบคอนเทนต์</label>
            <select value={template} onChange={e => setTemplate(e.target.value)} className="trendBox">
              <option value="ทิปส์ไอที">ทิปส์ไอที / แก้ปัญหาคอม</option>
              <option value="เลือกซื้อสินค้า">คำแนะนำก่อนซื้อ (Buying Guide)</option>
              <option value="โปรโมชัน">โพสต์ขาย/โปรโมชัน</option>
              <option value="free-text">พิมพ์คำสั่งเอง (Free-text)</option>
            </select>
          </div>

          {template === "ทิปส์ไอที" && (
            <div className="fileInput">
              <label>รูปแบบภาพ (Image Layout)</label>
              <div style={{ display: 'flex', gap: '16px', fontSize: '14px', marginTop: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontWeight: 'normal' }}>
                  <input type="radio" name="imageLayout" value="album5" checked={imageLayout === "album5"} onChange={e => setImageLayout(e.target.value)} />
                  อัลบั้ม 5 ภาพ (2 บน, 3 ล่าง)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontWeight: 'normal' }}>
                  <input type="radio" name="imageLayout" value="single" checked={imageLayout === "single"} onChange={e => setImageLayout(e.target.value)} />
                  ภาพเดี่ยว (Single Image)
                </label>
              </div>
            </div>
          )}

          <div className="fileInput">
            <label>{template === "free-text" ? "คำสั่งสำหรับ AI (Prompt)" : "หัวข้อ / สินค้า (เช่น 'วิธีเลือกเมาส์เกมมิ่ง' หรือ 'Notebook Acer')"}</label>
            {template === "free-text" ? (
              <textarea 
                value={prompt} 
                onChange={e => setPrompt(e.target.value)} 
                className="trendBox"
                placeholder='เช่น "ช่วยเขียนโพสต์แนะนำวิธีเลือกซื้อการ์ดจอสำหรับงบ 10,000 บาทหน่อย"'
                rows={5}
              />
            ) : (
              <input value={prompt} onChange={e => setPrompt(e.target.value)} />
            )}
          </div>
          <button className="primaryButton" onClick={handleGenerate} disabled={loading || !prompt}>
            {loading ? "กำลังร่างคอนเทนต์..." : "ร่างคอนเทนต์ด้วย Gemini"}
          </button>
        </div>
        <div className="panel stepPanel">
          <div className="sectionHeader"><h2>ผลลัพธ์จาก AI</h2></div>
          {result && (
            <div className="assetBox">
              {renderResult(result)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
