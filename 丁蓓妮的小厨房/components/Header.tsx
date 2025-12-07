import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="bg-china-red p-2 rounded-lg">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-stone-900 tracking-wide">
                丁蓓妮的小厨房
              </h1>
              <span className="text-xs text-stone-500 font-sans">AI 智能厨房助手</span>
            </div>
          </div>
          <div className="text-sm font-medium text-china-gold hidden sm:block">
            传承 · 创新 · 美味
          </div>
        </div>
      </div>
    </header>
  );
};