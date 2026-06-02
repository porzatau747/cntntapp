# Telegram Automation System Implementation Plan

> **For Antigravity:** REQUIRED WORKFLOW: Use `.agent/workflows/execute-plan.md` to execute this plan in single-flow mode.

**Goal:** เปลี่ยนระบบ Next.js ให้สามารถรับคำสั่งผ่าน Telegram Bot, คิวงานผ่าน Upstash QStash เพื่อประมวลผล (Scraping + Gemini), และโพสต์อัตโนมัติไปยัง Facebook 

**Architecture:** 
1. `/api/telegram` (Webhook) - รับข้อความจาก Telegram ส่งเข้า QStash ทันทีเพื่อกัน Time-out
2. `/api/worker` (QStash Target) - รัน Scraping + Gemini 2.5 Flash ร่างคอนเทนต์ และส่งกลับ Telegram พร้อมปุ่ม Approve/Reject
3. `/api/cron` (Vercel Cron) - ส่งงานเข้า QStash อัตโนมัติตามเวลา
4. `/api/facebook-publish` - รับ Callback Approve จาก Telegram และส่งผ่าน Facebook Graph API

**Tech Stack:** Next.js API Routes, Telegram Bot API, Upstash QStash, Facebook Graph API, Gemini API

---

### Task 1: Setup Upstash QStash SDK and Basic Telegram Webhook

**Files:**
- Modify: `apps/web-app/package.json`
- Create: `apps/web-app/src/app/api/telegram/route.ts`

**Step 1: Write the basic webhook receiver**
```typescript
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Received Telegram Webhook:", body);
    return NextResponse.json({ status: "ok" });
  } catch (e) {
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
```

**Step 2: Add QStash dependencies**
Run: `npm install @upstash/qstash node-telegram-bot-api` in `apps/web-app`

**Step 3: Commit**
```bash
git add package.json package-lock.json src/app/api/telegram/route.ts
git commit -m "feat: add telegram webhook and qstash dependencies"
```

### Task 2: Implement QStash Publisher and Worker

**Files:**
- Modify: `apps/web-app/src/app/api/telegram/route.ts`
- Create: `apps/web-app/src/app/api/worker/route.ts`

**Step 1: Update Telegram webhook to publish to QStash**
When a `/create` command is received, publish a message to QStash target `/api/worker`.

**Step 2: Create the worker endpoint**
The worker endpoint will receive the QStash event, run the scraping + Gemini logic (importing logic from the existing `generate-content` route), and send a message back to Telegram using `node-telegram-bot-api`.

**Step 3: Commit**
```bash
git add src/app/api/telegram/route.ts src/app/api/worker/route.ts
git commit -m "feat: implement qstash worker for background processing"
```

### Task 3: Telegram Approval Callback and Facebook Publish

**Files:**
- Modify: `apps/web-app/src/app/api/telegram/route.ts`
- Create: `apps/web-app/src/lib/facebook.ts`

**Step 1: Implement Facebook Post logic**
Create a helper to POST to `https://graph.facebook.com/v19.0/{page_id}/feed` using `FB_PAGE_ACCESS_TOKEN`.

**Step 2: Handle Callback Queries in Webhook**
If `body.callback_query` is received and data is `approve_<id>`, trigger the Facebook publishing logic, then send a message to Telegram "✅ โพสต์สำเร็จ".

**Step 3: Commit**
```bash
git add src/app/api/telegram/route.ts src/lib/facebook.ts
git commit -m "feat: handle telegram approve callbacks and post to facebook"
```

### Task 4: Setup Vercel Cron

**Files:**
- Create: `apps/web-app/src/app/api/cron/route.ts`
- Create/Modify: `apps/web-app/vercel.json`

**Step 1: Create Cron Route**
The cron route will simply push a generation job to QStash, similar to the Telegram `/create` command.

**Step 2: Setup vercel.json**
Add a `"crons"` section to trigger `/api/cron` daily at 09:00.

**Step 3: Commit**
```bash
git add src/app/api/cron/route.ts vercel.json
git commit -m "feat: add vercel cron for daily automation"
```
