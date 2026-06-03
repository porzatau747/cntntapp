"use client";

import React, { useState, useEffect } from 'react';
import './AgentOffice.css';

const AGENTS = [
  {
    id: 'scraper',
    name: 'บอทดึงข้อมูล',
    emoji: '🕷️',
    task: 'กำลังดึงข้อมูล Facebook...',
    color: '#3b82f6',
    bgColor: 'rgba(59,130,246,0.9)',
    role: 'ดึงข้อมูลโพสต์คู่แข่ง 4 เพจ',
    tasks: ['ดึงโพสต์จาก Comcraft', 'ดึงโพสต์จาก Techhub', 'ดึงโพสต์จาก CPUCore2Duo'],
    position: { top: '15%', left: '12%' },
  },
  {
    id: 'scorer',
    name: 'ระบบคำนวณคะแนน',
    emoji: '📊',
    task: 'กำลังคำนวณคะแนน...',
    color: '#eab308',
    bgColor: 'rgba(234,179,8,0.9)',
    role: 'คำนวณ Engagement Score',
    tasks: ['คำนวณ Like×1 + Comment×3 + Share×5', 'จัดอันดับ Top 5', 'ตัดโพสต์ที่ซ้ำ'],
    position: { top: '15%', right: '12%' },
  },
  {
    id: 'analyst',
    name: 'Gemini นักวิเคราะห์',
    emoji: '🧠',
    task: 'กำลังวิเคราะห์คอนเทนต์...',
    color: '#a855f7',
    bgColor: 'rgba(168,85,247,0.9)',
    role: 'วิเคราะห์ Hook, Pain Point, Trigger',
    tasks: ['ถอดรหัส Hook ประโยคเปิด', 'หา Pain Point ที่จี้ใจ', 'แนะนำแนวทางสำหรับ Advice'],
    position: { bottom: '18%', left: '12%' },
  },
  {
    id: 'notifier',
    name: 'บอทส่ง Telegram',
    emoji: '📨',
    task: 'กำลังส่งแจ้งเตือน Telegram...',
    color: '#10b981',
    bgColor: 'rgba(16,185,129,0.9)',
    role: 'ส่งรีพอร์ตเข้า Telegram ทุก 08:00',
    tasks: ['จัดรูปแบบ Markdown', 'ส่งสรุป Top 5 เข้ากลุ่ม', 'บันทึก Log'],
    position: { bottom: '18%', right: '12%' },
  },
];

const CHAT_LOG = [
  { author: 'เจ้าของ (คุณ)', badge: 'command', badgeLabel: 'คำสั่ง', body: 'เริ่มระบบ Monitor ได้เลย ดึงข้อมูลคู่แข่งทั้ง 4 เพจ' },
  { author: 'บอทดึงข้อมูล', badge: 'report', badgeLabel: 'รายงาน', body: 'เริ่มดึงข้อมูลจาก Comcraft, Techhub, CPUCore2Duo, Extreme IT เจอทั้งหมด 48 โพสต์' },
  { author: 'ระบบคำนวณคะแนน', badge: 'report', badgeLabel: 'รายงาน', body: 'คำนวณคะแนนเสร็จแล้ว Top 5 โพสต์ที่ปังที่สุดมาจาก Comcraft 2 โพสต์, Extreme IT 2 โพสต์, Techhub 1 โพสต์' },
  { author: 'Gemini นักวิเคราะห์', badge: 'success', badgeLabel: 'การวิเคราะห์', body: 'วิเคราะห์ครบ 5 โพสต์แล้ว พบว่า Hook แบบ "เปรียบเทียบสเปก" ได้ Engagement สูงสุด แนะนำให้ Advice ลองใช้แนวเดียวกัน' },
  { author: 'บอทส่ง Telegram', badge: 'success', badgeLabel: 'ส่งแล้ว', body: 'ส่งรีพอร์ตเข้า Telegram สำเร็จ ✅ ข้อความถูกส่งเข้ากลุ่ม Advice Team เรียบร้อยครับ' },
];

export function AgentOffice() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [visibleChats, setVisibleChats] = useState(1);

  useEffect(() => {
    const agentInterval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(agentInterval);
  }, []);

  useEffect(() => {
    const chatInterval = setInterval(() => {
      setVisibleChats(prev => prev < CHAT_LOG.length ? prev + 1 : prev);
    }, 4000);
    return () => clearInterval(chatInterval);
  }, []);

  const activeAgent = AGENTS[activeIdx];

  return (
    <div className="office-shell">
      {/* === SIDEBAR === */}
      <aside className="office-sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">A</div>
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-title">Advice สามร้อยยอด</span>
            <span className="sidebar-logo-sub">ออฟฟิศเสมือนจริง</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          {[
            { icon: '🏢', label: 'ภาพรวมออฟฟิศ', active: true },
            { icon: '💬', label: 'ศูนย์แชท', active: false },
            { icon: '👥', label: 'ตัวละคร', active: false },
            { icon: '📋', label: 'บอร์ดขั้นตอนงาน', active: false },
            { icon: '📖', label: 'ทักษะ / SOP', active: false },
            { icon: '📊', label: 'รายงาน', active: false },
            { icon: '⚙️', label: 'ตั้งค่า', active: false },
          ].map(item => (
            <button key={item.label} className={`sidebar-item ${item.active ? 'active' : ''}`}>
              <span className="sidebar-item-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-workspace">
          <div className="workspace-dot" />
          <div className="workspace-info">
            <span className="workspace-label">พื้นที่ทำงาน</span>
            <span className="workspace-name">Advice สามร้อยยอด</span>
          </div>
        </div>
      </aside>

      {/* === MAIN CENTER === */}
      <main className="office-main">
        {/* Top Bar */}
        <div className="office-topbar">
          {AGENTS.map((agent, i) => (
            <div key={agent.id} className="topbar-chip">
              <span className={`topbar-chip-dot ${i === activeIdx ? 'green' : 'yellow'}`} />
              <span>{agent.emoji} {agent.name}</span>
              <span style={{ color: i === activeIdx ? '#22c55e' : '#64748b', fontWeight: 600 }}>
                {i === activeIdx ? '● ออนไลน์' : '○ พัก'}
              </span>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="office-header">
          <div className="office-header-left">
            <span className="office-header-label">ภาพรวมออฟฟิศ</span>
            <h1 className="office-header-title">ศูนย์บัญชาการ Advice</h1>
            <p className="office-header-desc">
              หน้าหลักสำหรับดูสถานะ Agent ทั้ง 4 ตัว และงานเสี่ยงที่ต้องดูแล
            </p>
          </div>
          <div className="owner-badge">✅ ยืนยันเจ้าของแล้ว</div>
        </div>

        {/* Status Cards */}
        <div className="status-cards">
          {[
            { value: '48', label: 'โพสต์ที่ดึงข้อมูล', cls: 'blue', active: activeIdx === 0 },
            { value: '5', label: 'อันดับสูงสุด', cls: 'yellow', active: activeIdx === 1 },
            { value: '5/5', label: 'AI วิเคราะห์สำเร็จ', cls: 'purple', active: activeIdx === 2 },
            { value: '✅', label: 'ส่ง Telegram แล้ว', cls: 'green', active: activeIdx === 3 },
          ].map((card, i) => (
            <div key={i} className={`status-card ${card.cls} ${card.active ? 'active' : ''}`}>
              <span className="status-card-value">{card.value}</span>
              <span className="status-card-label">{card.label}</span>
            </div>
          ))}
        </div>

        {/* Agent Live Map */}
        <div className="office-map-wrapper">
          <div className="office-map-header">
            <span className="office-map-title">แผนที่จำลองบอททำงาน</span>
          </div>
          <div className="office-map">
            <div className="office-map-content">
              <img src="/images/pixel-office-bg.png" alt="ผังออฟฟิศเสมือนจริง" />
              
              {/* Room Labels */}
              <span className="room-label" style={{ top: '8%', left: '20%' }}>1. ดึงข้อมูล</span>
              <span className="room-label" style={{ top: '8%', right: '20%' }}>2. จัดอันดับ</span>
              <span className="room-label" style={{ bottom: '25%', left: '20%' }}>3. วิเคราะห์ AI</span>
              <span className="room-label" style={{ bottom: '25%', right: '20%' }}>4. ส่งรายงาน</span>

              {/* Agent Overlays */}
              {AGENTS.map((agent, i) => (
                <div
                  key={agent.id}
                  className="agent-overlay"
                  style={agent.position}
                >
                  {i === activeIdx && (
                    <div className="agent-status-bubble" style={{ background: agent.bgColor }}>
                      {agent.task}
                    </div>
                  )}
                  <div
                    className={`agent-avatar ${i === activeIdx ? 'active' : ''}`}
                    style={{
                      background: i === activeIdx ? agent.bgColor : 'rgba(30,58,95,0.8)',
                      borderColor: i === activeIdx ? agent.color : 'transparent',
                    }}
                  >
                    {agent.emoji}
                  </div>
                  <span className="agent-name-tag">{agent.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* === RIGHT PANEL: TEAM CHAT === */}
      <aside className="office-chat">
        <div className="chat-header">
          <div>
            <div className="chat-header-title">ห้องแชททีมงาน</div>
            <div className="chat-header-channel">#int-general</div>
          </div>
          <div className="chat-header-dots">
            <span style={{ background: '#22c55e' }} />
            <span style={{ background: '#eab308' }} />
            <span style={{ background: '#64748b' }} />
            <span style={{ background: '#64748b' }} />
          </div>
        </div>

        {/* Selected Agent Info */}
        <div className="chat-agent-info">
          <div className="chat-agent-top">
            <div>
              <div className="chat-agent-name">{activeAgent.emoji} {activeAgent.name}</div>
              <div className="chat-agent-role">{activeAgent.role}</div>
            </div>
            <span className="chat-agent-status-badge working">กำลังทำงาน</span>
          </div>
          <div className="chat-agent-stats">
            <div className="chat-agent-stat">
              <div className="chat-agent-stat-label">สถานะ</div>
              <div className="chat-agent-stat-value" style={{ color: activeAgent.color }}>ออนไลน์</div>
            </div>
            <div className="chat-agent-stat">
              <div className="chat-agent-stat-label">จำนวนงาน</div>
              <div className="chat-agent-stat-value">{activeAgent.tasks.length}</div>
            </div>
            <div className="chat-agent-stat">
              <div className="chat-agent-stat-label">ความเสี่ยง</div>
              <div className="chat-agent-stat-value" style={{ color: '#22c55e' }}>ต่ำ</div>
            </div>
          </div>
          <div className="chat-agent-tasks">
            {activeAgent.tasks.map((t, i) => (
              <div key={i} className="chat-agent-task-item">{t}</div>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="chat-messages">
          {CHAT_LOG.slice(0, visibleChats).map((msg, i) => (
            <div key={i} className={`chat-message ${i === 0 ? 'user' : ''}`}>
              <div className="chat-message-header">
                <span className="chat-message-author">{msg.author}</span>
                <span className={`chat-message-badge ${msg.badge}`}>{msg.badgeLabel}</span>
              </div>
              <div className="chat-message-body">{msg.body}</div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="chat-input-area">
          <div className="chat-input-box">
            <input type="text" placeholder="พิมพ์คำสั่งให้บอทได้เลย..." readOnly />
            <button className="chat-input-send">➤</button>
          </div>
          <div className="chat-quick-actions">
            {AGENTS.map(a => (
              <button key={a.id} className="chat-quick-btn">ถาม {a.name}</button>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="chat-bottom-actions">
          <button className="chat-action-btn secondary">📥 บันทึกไปยัง Notion</button>
          <button className="chat-action-btn primary">▶ ส่งไปยัง Next</button>
        </div>
      </aside>
    </div>
  );
}
