import React from 'react';
import { COMPANY_INFO } from '../../data/companyInfo';
import { MessageSquare } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl font-bold text-xs uppercase tracking-wider transition-all transform hover:scale-105"
      title="Chat on WhatsApp with Ashok Kumar"
    >
      <MessageSquare className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline">WHATSAPP GRP</span>
    </a>
  );
};
