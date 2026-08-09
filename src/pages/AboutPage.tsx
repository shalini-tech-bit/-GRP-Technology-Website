import React from 'react';
import { COMPANY_INFO } from '../data/companyInfo';
import { ShieldCheck, Cpu, Wrench, Layers, Award, CheckCircle2, ArrowRight, Phone, Mail, MessageSquare } from 'lucide-react';

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-16 py-8">
      {/* Header Banner */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">ENGINEERING EXCELLENCE</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
          ABOUT GRP TECHNOLOGY SOLUTION
        </h1>
        <p className="text-gray-300 text-sm leading-relaxed">
          Custom Industrial Tooling, Precision Sheet Metal Components & Machine Spare Parts Manufacturer in Ludhiana, Punjab.
        </p>
      </div>

      {/* Main Grid Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5 text-sm text-gray-300 leading-relaxed">
          <h2 className="text-xl font-bold text-white uppercase border-l-4 border-grp-red pl-3">
            PRECISION MANUFACTURING & CUSTOM TOOLROOM SERVICES
          </h2>
          <p>
            <strong className="text-white">GRP Technology Solution</strong>, under the leadership of <strong className="text-white">Ashok Kumar</strong>, operates an advanced toolroom facility located in Focal Point, Ludhiana. We specialize in custom drawing-based production for automotive tier suppliers, electrical enclosure manufacturers, and industrial machinery original equipment manufacturers (OEMs).
          </p>
          <p>
            Our core technical manufacturing capabilities include high-speed progressive press tools, compound blanking dies, heavy-duty VMC milling fixtures, robotic chassis welding fixtures, precision drill jigs, net former cold forging dies, and custom turned machine spare parts.
          </p>
          <div className="p-4 bg-grp-charcoal rounded-xl border border-grp-steel text-xs space-y-2">
            <span className="text-grp-red font-bold uppercase block">TOOLROOM MACHINERY SPECIFICATIONS:</span>
            <ul className="grid grid-cols-2 gap-2 text-gray-200">
              <li>• Sub-micron CNC Wire Cut EDM</li>
              <li>• High Precision VMC Milling</li>
              <li>• Spark Erosion EDM & EDM Drilling</li>
              <li>• Surface & Cylindrical Grinding</li>
            </ul>
          </div>
        </div>

        {/* Visiting Card Media Card */}
        <div className="relative rounded-2xl overflow-hidden border border-grp-steel shadow-2xl bg-grp-black p-4 space-y-4">
          <img
            src="/assets/visiting-card-updated.png"
            alt="GRP Technology Solution Business Card"
            className="w-full h-auto object-contain rounded-xl border border-grp-steel"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/visiting-card.png';
            }}
          />
          <div className="p-3 bg-grp-charcoal rounded-xl border border-grp-steel text-xs space-y-1">
            <span className="text-grp-red text-[10px] font-bold uppercase tracking-wider block">OFFICIAL CONTACT</span>
            <p className="text-white font-bold">{COMPANY_INFO.contactPerson} • {COMPANY_INFO.phone}</p>
            <p className="text-gray-300 text-[11px]">{COMPANY_INFO.address}</p>
          </div>
        </div>
      </div>

      {/* Core Manufacturing Spectrum */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-white text-center uppercase tracking-tight">
          OUR SPECIALIZED MANUFACTURING CAPABILITIES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'PRESS TOOL MANUFACTURING',
              desc: 'Progressive, Compound, Blanking, Piercing & Bending Dies engineered with D2/OHNS hardened tool steel.',
              image: '/press-tools/press-tool-1.jpg',
            },
            {
              title: 'JIGS & WELDING FIXTURES',
              desc: 'Robust VMC milling jigs and robotic chassis welding fixtures with copper heat-sinks and ceramic locators.',
              image: '/jig-and-fixture/jig-and-fixture-1.jpg',
            },
            {
              title: 'PRECISION MACHINE SPARES',
              desc: 'CNC turned stepped shafts, hardened helical gears, phosphor bronze lead screw nuts & custom spares.',
              image: '/machine-spares/machine-spares-1.jpg',
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-grp-charcoal rounded-xl border border-grp-steel overflow-hidden shadow-industrial">
              <img src={item.image} alt={item.title} className="w-full h-44 object-cover" />
              <div className="p-5 space-y-2">
                <h3 className="text-white font-bold text-sm">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-gradient-to-r from-grp-charcoal via-grp-steel/40 to-grp-charcoal p-8 rounded-2xl border border-grp-steel text-center space-y-4">
        <h3 className="text-2xl font-black text-white uppercase">HAVE A CUSTOM DRAWING REQUIREMENT?</h3>
        <p className="text-gray-300 text-xs max-w-xl mx-auto">
          Share your 2D/3D CAD drawing with GRP Technology Solution for rapid engineering review and competitive B2B quotation.
        </p>
        <button
          onClick={() => navigate('/quote')}
          className="bg-grp-red hover:bg-grp-redHover text-white px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-wider shadow-glow-red transition-all"
        >
          SUBMIT DRAWING FOR QUOTE
        </button>
      </div>
    </div>
  );
};
