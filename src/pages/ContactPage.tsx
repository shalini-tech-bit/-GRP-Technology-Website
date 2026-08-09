import React from 'react';
import { COMPANY_INFO } from '../data/companyInfo';
import { Phone, Mail, MapPin, MessageSquare, FileText, Clock, ExternalLink } from 'lucide-react';

interface ContactPageProps {
  navigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-12 py-8">
      {/* Header Banner */}
      <div className="text-center space-y-2 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">OFFICIAL REPOSITORY</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
          CONTACT GRP TECHNOLOGY SOLUTION
        </h1>
        <p className="text-gray-300 text-sm">
          Get in touch with lead engineer Ashok Kumar for custom tooling, press dies, and manufacturing inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Information Cards */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-6 shadow-industrial">
            <div className="border-b border-grp-steel pb-4">
              <h2 className="text-xl font-black text-white uppercase">{COMPANY_INFO.name}</h2>
              <span className="text-xs text-grp-red font-bold uppercase tracking-wider block">
                CONTACT PERSON: {COMPANY_INFO.contactPerson}
              </span>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4 text-sm">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="p-3 bg-grp-black rounded-xl border border-grp-steel hover:border-grp-red flex items-center gap-3 transition-colors group"
              >
                <div className="p-2 rounded-lg bg-grp-red/20 text-grp-red group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">OFFICIAL PHONE</span>
                  <span className="text-white font-bold">{COMPANY_INFO.phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="p-3 bg-grp-black rounded-xl border border-grp-steel hover:border-grp-red flex items-center gap-3 transition-colors group"
              >
                <div className="p-2 rounded-lg bg-grp-red/20 text-grp-red group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">OFFICIAL EMAIL</span>
                  <span className="text-white font-bold break-all">{COMPANY_INFO.email}</span>
                </div>
              </a>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-grp-black rounded-xl border border-grp-steel hover:border-emerald-500 flex items-center gap-3 transition-colors group"
              >
                <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">OFFICIAL WHATSAPP</span>
                  <span className="text-emerald-400 font-bold">{COMPANY_INFO.whatsapp}</span>
                </div>
              </a>

              <div className="p-3 bg-grp-black rounded-xl border border-grp-steel flex items-start gap-3">
                <div className="p-2 rounded-lg bg-grp-red/20 text-grp-red shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">OFFICIAL ADDRESS</span>
                  <span className="text-white font-bold leading-normal">{COMPANY_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Quick Action Triggers */}
            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 bg-grp-red hover:bg-grp-redHover text-white py-3 rounded-xl font-bold uppercase text-xs shadow-glow-red transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>CALL NOW</span>
              </a>

              <button
                onClick={() => navigate('/quote')}
                className="flex items-center justify-center gap-2 bg-grp-steel hover:bg-grp-steel/80 text-white py-3 rounded-xl font-bold uppercase text-xs transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>REQUEST QUOTE</span>
              </button>
            </div>
          </div>
        </div>

        {/* Location & Visiting Card Reference Card */}
        <div className="lg:col-span-6 space-y-6">
          {/* Location Card */}
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4 shadow-industrial">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-grp-steel pb-2">
              MANUFACTURING FACILITY LOCATION
            </h3>

            <div className="p-4 bg-grp-black rounded-xl border border-grp-steel space-y-3">
              <p className="text-xs text-gray-300 leading-relaxed">
                Our plant is located in Focal Point, Phase 04, Ludhiana, Punjab — India’s premier industrial engineering and toolroom manufacturing hub.
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-grp-red hover:underline"
              >
                <span>VIEW LOCATION ON GOOGLE MAPS</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Visiting Card Reference */}
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4 shadow-industrial">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-grp-steel pb-2">
              BRANDING & VISITING CARD REFERENCE
            </h3>
            <div className="rounded-xl overflow-hidden border border-grp-steel bg-grp-black p-2">
              <img
                src="/assets/visiting-card-updated.png"
                alt="GRP Technology Solution Business Card Reference"
                className="w-full h-auto object-contain rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/visiting-card.png';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
