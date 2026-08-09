import React from 'react';
import { COMPANY_INFO } from '../data/companyInfo';
import { PRODUCTS_DATA } from '../data/productsData';
import { ProductCard } from '../components/ui/ProductCard';
import {
  FileText,
  Box,
  CheckCircle2,
  Cpu,
  Wrench,
  Layers,
  Award,
  ArrowRight,
  ShieldCheck,
  Zap,
  Phone,
  MessageSquare,
  Mail,
  Clock,
  MapPin,
  Upload,
} from 'lucide-react';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const featuredProducts = PRODUCTS_DATA.filter((p) => p.featured);

  const capabilities = [
    { title: 'Press Tool Manufacturing', desc: 'Progressive, Compound, Blanking & Piercing Tooling', icon: Wrench },
    { title: 'Jigs & Fixtures', desc: 'CNC Machining, Milling & Boring Production Fixtures', icon: Box },
    { title: 'Welding Fixtures', desc: 'Heavy-Duty Robotic Chassis Welding Fixtures', icon: Zap },
    { title: 'CNC Wire Cut EDM', desc: 'Sub-micron EDM Wire Erosion Cutting', icon: Cpu },
    { title: 'EDM Spark Erosion', desc: 'Micro Spark Erosion & High-Speed Hole Drilling', icon: Zap },
  ];

  const processSteps = [
    { num: '01', title: 'REQUIREMENT', desc: 'Customer shares drawing, 3D CAD file, or sample specifications.' },
    { num: '02', title: 'ENGINEERING REVIEW', desc: 'Technical analysis, material selection, tolerance check & quote generation.' },
    { num: '03', title: 'MANUFACTURING', desc: 'Precision production using VMC, CNC Wire Cut, EDM & grinding.' },
    { num: '04', title: 'QUALITY INSPECTION', desc: 'CMM inspection, hardness testing & dimensional verification against drawing.' },
    { num: '05', title: 'DELIVERY', desc: 'Dispatched with protective anti-rust coating & test reports.' },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Cinematic Industrial Hero Section */}
      <section className="relative pt-6 pb-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* Top Hero Text Intro */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-grp-steel/60 pb-8">
            <div className="space-y-4 max-w-3xl text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-grp-charcoal border border-grp-steel text-xs font-semibold text-gray-300">
                <span className="w-2 h-2 rounded-full bg-grp-red shadow-glow-red" />
                <span>{COMPANY_INFO.name} • LUDHIANA, PUNJAB</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black tracking-tight text-white leading-tight uppercase">
                PRECISION ENGINEERING.<br />
                <span className="text-grp-red red-glow-text">BUILT TO PERFORM.</span>
              </h1>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                {COMPANY_INFO.tagline} Custom Press Tools, Sheet Metal Components, Jigs, Fixtures, Machined Components & Industrial Spare Parts manufactured in Ludhiana, India.
              </p>
            </div>

            {/* Quick Hero CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                onClick={() => navigate('/quote')}
                className="flex items-center justify-center gap-2 bg-grp-red hover:bg-grp-redHover text-white px-6 py-3.5 rounded-xl font-extrabold uppercase text-xs tracking-wider shadow-glow-red transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4" />
                <span>REQUEST A QUOTE</span>
              </button>

              <button
                onClick={() => navigate('/quote')}
                className="flex items-center justify-center gap-2 bg-grp-charcoal hover:bg-grp-steel text-white px-6 py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider border border-grp-steel transition-all"
              >
                <Upload className="w-4 h-4 text-grp-red" />
                <span>UPLOAD CAD DRAWING</span>
              </button>
            </div>
          </div>

          {/* Real GRP Technology Engineering Showcase Cards (Replaces 3D model block completely) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              onClick={() => navigate('/products')}
              className="group relative bg-grp-charcoal rounded-2xl border border-grp-steel overflow-hidden shadow-2xl cursor-pointer hover:border-grp-red/70 transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative bg-grp-black">
                <img
                  src="/press-tools/press-tool-1.jpg"
                  alt="GRP Progressive Press Tooling"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grp-black via-transparent to-transparent opacity-90" />
                <span className="absolute top-3 left-3 bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                  REAL GRP PHOTO
                </span>
              </div>
              <div className="p-5 space-y-2 text-left bg-grp-charcoal">
                <span className="text-[10px] font-bold text-grp-red uppercase tracking-wider block">
                  PRECISION TOOLROOM
                </span>
                <h3 className="text-white font-bold text-lg group-hover:text-grp-red transition-colors">
                  Progressive Press Tools
                </h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  High-speed multi-station progressive press tools engineered with D2 tool steel & sub-micron wire-cut EDM.
                </p>
              </div>
            </div>

            <div
              onClick={() => navigate('/products')}
              className="group relative bg-grp-charcoal rounded-2xl border border-grp-steel overflow-hidden shadow-2xl cursor-pointer hover:border-grp-red/70 transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative bg-grp-black">
                <img
                  src="/jig-and-fixture/jig-and-fixture-1.jpg"
                  alt="GRP Milling Jigs & Fixtures"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grp-black via-transparent to-transparent opacity-90" />
                <span className="absolute top-3 left-3 bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                  REAL GRP PHOTO
                </span>
              </div>
              <div className="p-5 space-y-2 text-left bg-grp-charcoal">
                <span className="text-[10px] font-bold text-grp-red uppercase tracking-wider block">
                  CNC MACHINING FIXTURES
                </span>
                <h3 className="text-white font-bold text-lg group-hover:text-grp-red transition-colors">
                  CNC Jigs & Milling Fixtures
                </h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  VMC machining jigs, pneumatic clamping fixtures, and precision locator plates for high-vibration milling.
                </p>
              </div>
            </div>

            <div
              onClick={() => navigate('/products')}
              className="group relative bg-grp-charcoal rounded-2xl border border-grp-steel overflow-hidden shadow-2xl cursor-pointer hover:border-grp-red/70 transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative bg-grp-black">
                <img
                  src="/welding-fixture/welding-fixture.jpg"
                  alt="GRP Robotic Welding Fixtures"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grp-black via-transparent to-transparent opacity-90" />
                <span className="absolute top-3 left-3 bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                  REAL GRP PHOTO
                </span>
              </div>
              <div className="p-5 space-y-2 text-left bg-grp-charcoal">
                <span className="text-[10px] font-bold text-grp-red uppercase tracking-wider block">
                  ROBOTIC WELDING
                </span>
                <h3 className="text-white font-bold text-lg group-hover:text-grp-red transition-colors">
                  Chassis Welding Fixtures
                </h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  Distortion-free chassis & tubular frame welding fixtures equipped with copper heat sinks & toggle clamps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL VISITING CARD & OFFICIAL COMPANY SECTION */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-grp-charcoal rounded-2xl border border-grp-steel overflow-hidden shadow-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT: Actual Visiting Card Image Asset */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative rounded-xl overflow-hidden border-2 border-grp-steel shadow-2xl group bg-grp-black">
              <img
                src="/assets/visiting-card-updated.png"
                alt="GRP Technology Solution Business Card"
                className="w-full h-auto object-contain group-hover:scale-102 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/visiting-card.png';
                }}
              />
              <div className="absolute top-3 left-3 bg-grp-black/90 backdrop-blur-md px-3 py-1 rounded-md border border-grp-red/50 text-[10px] font-black text-grp-red uppercase tracking-wider">
                OFFICIAL BUSINESS CARD
              </div>
            </div>
          </div>

          {/* RIGHT: Official Company & Contact Details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-grp-red">VERIFIED BUSINESS REPOSITORY</span>
              <h2 className="text-3xl font-black text-white tracking-tight uppercase leading-tight">
                {COMPANY_INFO.name}
              </h2>
              <p className="text-gray-300 text-sm font-semibold">
                Contact Person: <span className="text-white font-bold">{COMPANY_INFO.contactPerson}</span>
              </p>
            </div>

            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-grp-black border border-grp-steel">
                <Phone className="w-4 h-4 text-grp-red shrink-0" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">OFFICIAL PHONE</span>
                  <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-white font-bold hover:text-grp-red">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-grp-black border border-grp-steel">
                <Mail className="w-4 h-4 text-grp-red shrink-0" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">OFFICIAL EMAIL</span>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-white font-bold hover:text-grp-red break-all">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-grp-black border border-grp-steel">
                <MapPin className="w-4 h-4 text-grp-red shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">PLANT & OFFICE ADDRESS</span>
                  <span className="text-white font-semibold leading-normal">{COMPANY_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-1.5 bg-grp-red hover:bg-grp-redHover text-white py-3 rounded-xl font-bold uppercase text-xs shadow-glow-red transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>CALL NOW</span>
              </a>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold uppercase text-xs transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WHATSAPP</span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center justify-center gap-1.5 bg-grp-steel hover:bg-grp-steel/80 text-white py-3 rounded-xl font-bold uppercase text-xs transition-all"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>EMAIL US</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Manufacturing Capabilities Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-grp-red">OUR CORE COMPETENCIES</span>
          <h2 className="text-3xl font-black text-white tracking-tight uppercase">OUR MANUFACTURING CAPABILITIES</h2>
          <p className="text-gray-400 text-xs">
            Advanced toolroom capabilities supporting precision automotive, electrical & industrial OEMs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {capabilities.map((cap, idx) => {
            const IconComp = cap.icon;
            return (
              <div
                key={idx}
                onClick={() => navigate('/capabilities')}
                className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel hover:border-grp-red/60 transition-all duration-300 cursor-pointer group space-y-3 shadow-industrial"
              >
                <div className="p-2.5 w-fit rounded-lg bg-grp-black border border-grp-steel group-hover:border-grp-red text-grp-red">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-white font-bold text-sm group-hover:text-grp-red transition-colors leading-snug">
                  {cap.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Products Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-grp-steel/60 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-grp-red">PRECISION CATALOGUE</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              REAL GRP ENGINEERING PRODUCTS
            </h2>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="flex items-center gap-1.5 text-xs font-bold text-grp-red hover:text-white uppercase tracking-wider transition-colors"
          >
            <span>VIEW ALL PRODUCTS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} navigate={navigate} />
          ))}
        </div>
      </section>

      {/* 5. Animated 5-Step Manufacturing Process */}
      <section className="bg-grp-charcoal/80 border-y border-grp-steel py-16">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-grp-red">WORKFLOW EXCELLENCE</span>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">OUR 5-STEP MANUFACTURING PROCESS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="relative p-6 bg-grp-black rounded-xl border border-grp-steel hover:border-grp-red transition-all group space-y-3"
              >
                <span className="text-3xl font-black font-mono text-grp-red/40 group-hover:text-grp-red transition-colors">
                  {step.num}
                </span>
                <h3 className="text-white font-bold text-sm">{step.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why GRP Technology Section */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-grp-red">WHY GRP TECHNOLOGY?</span>
          <h2 className="text-3xl font-black text-white tracking-tight uppercase">
            TRUSTED PARTNER FOR CUSTOM INDUSTRIAL MANUFACTURING
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            At GRP Technology Solution, we combine precision CNC wire-cut EDM technology, heavy press toolmaking expertise, and rigorous quality inspection to deliver zero-defect manufacturing components.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            'Precision Engineering Focus',
            'Drawing-Based Custom Production',
            'Strict Quality Inspection',
            'Fast Quotation & Turnaround',
            'Advanced Toolroom Machinery',
            'Reliable B2B Delivery Logistics',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 text-xs text-white font-semibold bg-grp-charcoal p-3 rounded-xl border border-grp-steel">
              <CheckCircle2 className="w-4 h-4 text-grp-red shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => navigate('/about')}
            className="bg-grp-red hover:bg-grp-redHover text-white px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-wider shadow-glow-red transition-all"
          >
            LEARN MORE ABOUT GRP
          </button>
        </div>
      </section>
    </div>
  );
};
