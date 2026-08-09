import React from 'react';
import { COMPANY_INFO } from '../../data/companyInfo';
import { CATEGORIES_LIST } from '../../data/productsData';
import { Phone, Mail, MapPin, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-grp-black border-t border-grp-steel text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Info Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt={COMPANY_INFO.name}
              className="h-10 w-auto object-contain"
            />
            <div>
              <h3 className="text-white font-black text-lg tracking-tight">GRP TECHNOLOGY</h3>
              <span className="text-[10px] uppercase tracking-widest text-grp-red font-bold block">
                SOLUTION
              </span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-gray-300">
            Leading B2B manufacturer of high-precision Press Tools, Sheet Metal Stamped Components,
            Jigs & Fixtures, Robotic Welding Fixtures, Net Former Tooling & CNC Machined Machine Spares.
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-white bg-grp-charcoal px-3 py-2 rounded-lg border border-grp-steel w-fit">
            <ShieldCheck className="w-4 h-4 text-grp-red" />
            <span>ISO Quality Manufacturing Standards</span>
          </div>
        </div>

        {/* Products Catalogue Links */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-grp-red pl-2.5">
            OUR PRODUCT CATEGORIES
          </h4>
          <ul className="space-y-2 text-xs">
            {CATEGORIES_LIST.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => {
                    navigate('/products?category=' + encodeURIComponent(cat));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-grp-red transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight className="w-3 h-3 text-grp-red opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>{cat}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links & Manufacturing Services */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-grp-red pl-2.5">
            QUICK NAVIGATION
          </h4>
          <ul className="space-y-2 text-xs">
            {['HOME', 'ABOUT', 'PRODUCTS', 'CAPABILITIES', '3D SHOWCASE', 'GALLERY', 'REQUEST QUOTE', 'CONTACT'].map((item) => (
              <li key={item}>
                <button
                  onClick={() => {
                    const path = item === 'HOME' ? '/' : '/' + item.toLowerCase().replace(' ', '-');
                    navigate(path);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Official Contact Column */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-grp-red pl-2.5">
            OFFICIAL CONTACT
          </h4>
          <div className="space-y-3 text-xs">
            <p className="text-white font-bold text-sm">{COMPANY_INFO.contactPerson}</p>
            
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-start gap-2.5 text-gray-300 hover:text-grp-red transition-colors"
            >
              <Phone className="w-4 h-4 text-grp-red shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-start gap-2.5 text-gray-300 hover:text-grp-red transition-colors"
            >
              <Mail className="w-4 h-4 text-grp-red shrink-0 mt-0.5" />
              <span className="break-all">{COMPANY_INFO.email}</span>
            </a>

            <div className="flex items-start gap-2.5 text-gray-300">
              <MapPin className="w-4 h-4 text-grp-red shrink-0 mt-0.5" />
              <span className="leading-normal">{COMPANY_INFO.address}</span>
            </div>
          </div>

          {/* Quick Action Triggers */}
          <div className="pt-2 grid grid-cols-2 gap-2 text-xs">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-1.5 bg-grp-charcoal hover:bg-grp-steel text-white py-2 rounded-lg border border-grp-steel font-bold transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-grp-red" />
              <span>CALL</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-emerald-700/80 hover:bg-emerald-600 text-white py-2 rounded-lg font-bold transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-grp-steel/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <p>{COMPANY_INFO.copyright}</p>
        <p className="text-[11px] text-gray-400">
          Precision Tooling • CNC Wire Cut • EDM Drilling • Sheet Metal Stamping • Ludhiana
        </p>
      </div>
    </footer>
  );
};
