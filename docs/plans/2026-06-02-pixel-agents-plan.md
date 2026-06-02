# แผนการนำ Pixel Agents มาใช้งาน (Implementation Plan)

> **สำหรับ Antigravity:** REQUIRED WORKFLOW: ใช้ `.agent/workflows/execute-plan.md` เพื่อรันแผนงานนี้ในโหมด single-flow

**เป้าหมาย:** นำออฟฟิศตัวละครพิกเซล 2D เข้ามาแสดงผลใน Dashboard เพื่อให้เห็นภาพรวมของงานที่รันอยู่เบื้องหลังได้ชัดเจน

**สถาปัตยกรรม (Architecture):** สร้าง React Component ใหม่ชื่อ `AgentOffice` นำไปวางในหน้า Dashboard โดยใช้ CSS Sprites ในการทำแอนิเมชันตัวละคร State จะถูกดึงมาจาก Context หรือ Props ที่มีอยู่เดิม

**Tech Stack:** React 18, Next.js, Tailwind CSS

---

### Task 1: เพิ่มไฟล์รูป Pixel และ CSS

**ไฟล์ที่เกี่ยวข้อง:**
- สร้าง: `apps/web-app/public/images/agents/characters.png`
- สร้าง: `apps/web-app/src/components/AgentOffice.css`

**Step 1: เขียน CSS Keyframes**
```css
/* apps/web-app/src/components/AgentOffice.css */
.agent-sprite {
  width: 32px;
  height: 32px;
  background-image: url('/images/agents/characters.png');
  animation: idle 2s steps(4) infinite;
}
.agent-working {
  animation: typing 0.5s steps(2) infinite;
}
@keyframes idle {
  from { background-position: 0 0; }
  to { background-position: -128px 0; }
}
@keyframes typing {
  from { background-position: 0 -32px; }
  to { background-position: -64px -32px; }
}
```

**Step 2: คอมมิต (Commit)**
```bash
git add apps/web-app/public/images/agents/ apps/web-app/src/components/AgentOffice.css
git commit -m "feat: add pixel agent assets and animation CSS"
```

### Task 2: สร้าง Component `AgentOffice`

**ไฟล์ที่เกี่ยวข้อง:**
- สร้าง: `apps/web-app/src/components/AgentOffice.tsx`

**Step 1: เขียนโค้ด React Component**
```tsx
import React from 'react';
import './AgentOffice.css';

interface AgentOfficeProps {
  isScraping?: boolean;
  isGeneratingAI?: boolean;
}

export function AgentOffice({ isScraping, isGeneratingAI }: AgentOfficeProps) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl flex gap-8 mb-6 border border-gray-700">
      <div className="flex flex-col items-center relative">
        <div className={`agent-sprite ${isScraping ? 'agent-working' : ''}`} />
        <span className="text-xs text-gray-400 mt-2">Scraping Bot</span>
        {isScraping && <div className="absolute -top-6 bg-blue-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">กำลังดึงข้อมูล...</div>}
      </div>
      <div className="flex flex-col items-center relative">
        <div className={`agent-sprite ${isGeneratingAI ? 'agent-working' : ''}`} />
        <span className="text-xs text-gray-400 mt-2">AI Writer</span>
        {isGeneratingAI && <div className="absolute -top-6 bg-purple-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">กำลังสร้างคอนเทนต์...</div>}
      </div>
    </div>
  );
}
```

**Step 2: คอมมิต (Commit)**
```bash
git add apps/web-app/src/components/AgentOffice.tsx
git commit -m "feat: create AgentOffice React component"
```

### Task 3: ติดตั้งเข้ากับ Dashboard

**ไฟล์ที่เกี่ยวข้อง:**
- แก้ไข: `apps/web-app/src/app/page.tsx`

**Step 1: เรียกใช้ Component ในหน้า Dashboard**
นำเข้า (Import) `<AgentOffice />` และวางไว้ที่ส่วนบนสุดของ Dashboard หลัก

**Step 2: คอมมิต (Commit)**
```bash
git add apps/web-app/src/app/page.tsx
git commit -m "feat: integrate AgentOffice into main dashboard"
```
