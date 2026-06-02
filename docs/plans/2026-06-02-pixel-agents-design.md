# เอกสารออกแบบการเชื่อมต่อ Pixel Agents บน Dashboard

## บริบท (Context)
เราต้องการนำตัวละครพิกเซลมาเป็นตัวแทนของบอทที่ทำงานเบื้องหลัง (เช่น บอท Playwright ดึงข้อมูลสต็อก, บอท AI เขียนคอนเทนต์) เพื่อแสดงผลบนหน้า Dashboard ของ Weekly Content Planner โดยได้แรงบันดาลใจจากโปรเจค pixel-agents

## การออกแบบ UI/UX
**โซนห้องทำงานจำลอง (Dedicated Agent Area)**: เราจะสร้าง Component `AgentOffice` ไปวางไว้ส่วนบนสุดของ Dashboard
- ภายในจะมีตัวละคร 2-3 ตัว นั่งประจำโต๊ะทำงาน
- ตัวละครแต่ละตัวจะเป็นตัวแทนของบอทเบื้องหลัง (เช่น "Scraping Bot", "AI Writer")
- เมื่อบอทว่าง ตัวละครจะแสดงแอนิเมชันนั่งหายใจ/กะพริบตา (Idle)
- เมื่อบอทกำลังทำงาน ตัวละครจะสลับไปพิมพ์งานรัวๆ (Working) พร้อมโชว์กล่องข้อความ (Speech Bubble) เช่น "กำลังดึงข้อมูล..."

## สถาปัตยกรรมเชิงเทคนิค (Technical Architecture)
- **Component**: เป็น React Server/Client component อยู่ที่ `apps/web-app/src/components/AgentOffice.tsx`
- **Styling**: ใช้ Tailwind CSS จัด Layout และใช้ CSS Keyframes กับภาพ Sprite (ด้วยคำสั่ง `steps()`) เพื่อทำแอนิเมชันโดยไม่กินทรัพยากรเครื่อง
- **State Management**: เชื่อมต่อกับ React Query หรือ Global State เดิม เพื่อดักจับสถานะ `isLoading` ของงานเบื้องหลัง
- **Assets**: ภาพ Sprite Sheet ของตัวละครพิกเซล จะถูกเก็บไว้ที่ `public/images/agents/`

## แนวทางอื่นที่พิจารณา (Alternative Considered)
- *Floating Widget*: ไม่รบกวนหน้าจอแต่อาจจะสังเกตเห็นยาก
- *Inline Indicators*: แสดงผลชัดเจนว่าทำอะไรอยู่ แต่ทำให้ UI ดูรก
- เราจึงเลือก *Dedicated Agent Area* ซึ่งทำหน้าที่เหมือนศูนย์บัญชาการหลัก และเข้ากับรูปแบบของแอปพลิเคชันได้ดีที่สุด
