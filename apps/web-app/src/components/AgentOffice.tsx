import React from 'react';
import './AgentOffice.css';

interface AgentOfficeProps {
  isScraping?: boolean;
  isGeneratingAI?: boolean;
}

export function AgentOffice({ isScraping, isGeneratingAI }: AgentOfficeProps) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl flex gap-8 mb-6 border border-gray-700 w-fit">
      <div className="flex flex-col items-center relative">
        <div className={`agent-sprite ${isScraping ? 'agent-working' : ''}`} />
        <span className="text-xs text-gray-400 mt-2 font-mono">Scraping Bot</span>
        {isScraping && (
          <div className="absolute -top-6 bg-blue-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap animate-bounce shadow-lg">
            กำลังดึงข้อมูล...
          </div>
        )}
      </div>
      <div className="flex flex-col items-center relative">
        <div className={`agent-sprite ${isGeneratingAI ? 'agent-working' : ''}`} style={{ backgroundPosition: '0 -64px' /* different character */ }} />
        <span className="text-xs text-gray-400 mt-2 font-mono">AI Writer</span>
        {isGeneratingAI && (
          <div className="absolute -top-6 bg-purple-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap animate-bounce shadow-lg">
            กำลังสร้างคอนเทนต์...
          </div>
        )}
      </div>
    </div>
  );
}
