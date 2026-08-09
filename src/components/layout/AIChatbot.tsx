import React, { useState, useRef, useEffect } from 'react';
import { COMPANY_INFO } from '../../data/companyInfo';
import { useQuote } from '../../context/QuoteContext';
import { MessageSquare, X, Send, Bot, User, Sparkles, FileText, ArrowRight } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  options?: { label: string; action: string }[];
  timestamp: string;
}

interface AIChatbotProps {
  navigate: (path: string) => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ navigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { submitQuoteRequest } = useQuote();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Lead qualification flow state
  const [qualificationStep, setQualificationStep] = useState<number>(0);
  const [leadData, setLeadData] = useState<{
    name?: string;
    company?: string;
    phone?: string;
    email?: string;
    product?: string;
    quantity?: number;
    material?: string;
  }>({});

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-0',
      sender: 'ai',
      text: `Hi! I'm GRP AI Assistant.\nHow can I help with your manufacturing requirement?`,
      options: [
        { label: 'FIND A PRODUCT', action: 'find_product' },
        { label: 'REQUEST A QUOTE', action: 'request_quote' },
        { label: 'UPLOAD DRAWING', action: 'upload_drawing' },
        { label: 'CONTACT GRP TECHNOLOGY', action: 'contact_grp' },
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const addMessage = (sender: 'ai' | 'user', text: string, options?: { label: string; action: string }[]) => {
    setMessages((prev) => [
      ...prev,
      {
        id: 'msg-' + Date.now() + Math.random(),
        sender,
        text,
        options,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleOptionClick = (action: string, label: string) => {
    addMessage('user', label);

    switch (action) {
      case 'find_product':
        addMessage('ai', 'We offer custom Press Tools, Sheet Metal Components, Jigs & Fixtures, Drilling Fixtures, Robotic Welding Fixtures, Gauge/Milling Components, Net Former Tooling, and Machine Spares.', [
          { label: 'BROWSE CATALOGUE', action: 'nav_products' },
          { label: 'REQUEST A QUOTE', action: 'request_quote' },
        ]);
        break;
      case 'request_quote':
        setQualificationStep(1);
        addMessage('ai', 'Excellent! I can help you submit a custom quote request directly to Ashok Kumar at GRP Technology Solution.\n\nFirst, what is your Full Name?');
        break;
      case 'upload_drawing':
        addMessage('ai', 'You can upload 2D/3D CAD drawings (.PDF, .DWG, .DXF, .STEP, .STP, .OBJ, .GLB) on our dedicated quote page.', [
          { label: 'GO TO DRAWING UPLOAD', action: 'nav_quote' },
        ]);
        break;
      case 'contact_grp':
        addMessage('ai', `You can reach GRP Technology Solution directly:\n\n👤 Ashok Kumar\n📞 Phone: ${COMPANY_INFO.phone}\n✉️ Email: ${COMPANY_INFO.email}\n📍 Address: ${COMPANY_INFO.address}`, [
          { label: 'CALL NOW', action: 'call_now' },
          { label: 'OPEN WHATSAPP', action: 'open_whatsapp' },
        ]);
        break;
      case 'nav_products':
        navigate('/products');
        setIsOpen(false);
        break;
      case 'nav_quote':
        navigate('/quote');
        setIsOpen(false);
        break;
      case 'call_now':
        window.location.href = `tel:${COMPANY_INFO.phoneRaw}`;
        break;
      case 'open_whatsapp':
        window.open(COMPANY_INFO.whatsappUrl, '_blank');
        break;
      default:
        break;
    }
  };

  const processUserInput = (userText: string) => {
    const lower = userText.toLowerCase();

    // Lead qualification step handler
    if (qualificationStep > 0) {
      if (qualificationStep === 1) {
        setLeadData((prev) => ({ ...prev, name: userText }));
        setQualificationStep(2);
        addMessage('ai', `Nice to meet you, ${userText}! What is your Company Name?`);
        return;
      }
      if (qualificationStep === 2) {
        setLeadData((prev) => ({ ...prev, company: userText }));
        setQualificationStep(3);
        addMessage('ai', `Got it. What is your Contact Phone Number?`);
        return;
      }
      if (qualificationStep === 3) {
        setLeadData((prev) => ({ ...prev, phone: userText }));
        setQualificationStep(4);
        addMessage('ai', `Great. Which product category or custom requirement do you need? (e.g. Welding Fixture, Progressive Die, Sheet Metal Bracket)`);
        return;
      }
      if (qualificationStep === 4) {
        const finalData = { ...leadData, product: userText };
        setQualificationStep(0);

        // Submit to context
        submitQuoteRequest({
          customerName: finalData.name || 'Web Visitor',
          companyName: finalData.company || 'Direct Inquiry',
          phone: finalData.phone || COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
          productName: finalData.product || 'Custom Tooling Requirement',
          category: 'PRESS TOOLS',
          quantity: 1,
          material: 'As per drawing',
          requiredDeliveryDate: '2026-08-30',
          technicalRequirements: userText,
        });

        addMessage('ai', `Thank you ${finalData.name}! Your quote request for "${userText}" has been logged successfully with GRP Technology Solution.\n\nOur team will review your requirement and reach out shortly to ${finalData.phone}.`, [
          { label: 'VIEW QUOTE STATUS', action: 'nav_account' },
          { label: 'WHATSAPP US DIRECTLY', action: 'open_whatsapp' },
        ]);
        return;
      }
    }

    // Natural Language Queries
    if (lower.includes('welding') || lower.includes('fixture') || lower.includes('jig')) {
      addMessage('ai', 'GRP Technology Solution manufactures custom heavy-duty welding fixtures, machining jigs, and drilling fixtures with hardened locators and copper heat-sink backings. Would you like to request a quotation?', [
        { label: 'REQUEST A QUOTE', action: 'request_quote' },
        { label: 'VIEW 3D SHOWCASE', action: 'nav_3d' },
      ]);
    } else if (lower.includes('press') || lower.includes('die') || lower.includes('tool')) {
      addMessage('ai', 'We specialize in progressive press tools, compound dies, and blanking tools using D2/OHNS steel with ±0.005mm accuracy. Would you like to upload your CAD drawing?', [
        { label: 'UPLOAD DRAWING', action: 'upload_drawing' },
      ]);
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate')) {
      addMessage('ai', 'For standard components, prices are listed on the product detail page. For custom tools and fixtures, we generate custom quotes based on your CAD drawings and specifications.', [
        { label: 'REQUEST A QUOTE', action: 'request_quote' },
      ]);
    } else if (lower.includes('phone') || lower.includes('contact') || lower.includes('address') || lower.includes('ashok')) {
      addMessage('ai', `GRP Technology Solution\nContact Person: Ashok Kumar\nPhone: ${COMPANY_INFO.phone}\nEmail: ${COMPANY_INFO.email}\nAddress: ${COMPANY_INFO.address}`, [
        { label: 'CALL NOW', action: 'call_now' },
      ]);
    } else {
      addMessage('ai', `I can assist with custom Press Tools, Sheet Metal Components, Jigs, Fixtures, and Spare Parts. For specific technical specs, please contact Ashok Kumar directly at ${COMPANY_INFO.phone}.`, [
        { label: 'REQUEST A QUOTE', action: 'request_quote' },
        { label: 'CONTACT GRP TECHNOLOGY', action: 'contact_grp' },
      ]);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input;
    setInput('');
    addMessage('user', text);
    setTimeout(() => processUserInput(text), 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-grp-red hover:bg-grp-redHover text-white px-4 py-3 rounded-full shadow-glow-red font-bold text-xs uppercase tracking-wider transition-all transform hover:scale-105 group"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-grp-red animate-pulse" />
          </div>
          <span>GRP AI ASSISTANT</span>
        </button>
      )}

      {/* Chat Window Container */}
      {isOpen && (
        <div className="w-[350px] sm:w-[380px] h-[520px] bg-grp-black/95 backdrop-blur-md border border-grp-steel rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-grp-charcoal border-b border-grp-steel px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-grp-red/20 border border-grp-red/50 flex items-center justify-center">
                <Bot className="w-4 h-4 text-grp-red" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs tracking-wide">GRP AI ASSISTANT</h4>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online • Instant RFQ Assistant</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-grp-steel/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-grp-red text-white rounded-br-none font-medium shadow-glow-red'
                      : 'bg-grp-charcoal border border-grp-steel text-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Option Pills */}
                {msg.options && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleOptionClick(opt.action, opt.label)}
                        className="bg-grp-steel/60 hover:bg-grp-red hover:text-white text-gray-300 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-grp-steel transition-all text-left"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[9px] text-gray-400 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-grp-charcoal/80 border-t border-grp-steel flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about press tools, fixtures, quotes..."
              className="flex-1 bg-grp-black border border-grp-steel rounded-xl px-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-grp-red"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-grp-red hover:bg-grp-redHover text-white shadow-glow-red transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
