import React from 'react';
import { Cpu, Wrench, Layers, Box, ShieldCheck, Zap, Clock, Award, FileText } from 'lucide-react';

interface CapabilitiesPageProps {
  navigate: (path: string) => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ navigate }) => {
  const capList = [
    {
      title: 'Press Tool Manufacturing',
      desc: 'High-speed progressive, compound, blanking, piercing & bending dies engineered with D2, HCHCR & OHNS alloy steel for automotive and electrical sheet metal stamping.',
      specs: ['Sub-micron tolerances ±0.005mm', 'Hardness up to 62 HRC', 'Press capacity up to 250 Ton'],
      icon: Wrench,
    },
    {
      title: 'Jigs & Fixtures',
      desc: 'High-repeatability VMC milling jigs, boring fixtures, and modular batch manufacturing clamps designed for vibration-free heavy machining operations.',
      specs: ['Baseplate flatness < 0.005mm', 'Pneumatic & manual toggle clamping', 'Hardened ground locator pins'],
      icon: Box,
    },
    {
      title: 'Robotic Welding Fixtures',
      desc: 'Distortion-free chassis & manifold welding fixtures built with copper heat sinks, pneumatic toggle arms, and spatter-resistant ceramic location pins.',
      specs: ['Integrated copper earthing', 'Robotic arm clearance zones', 'Spatter-proof clamping'],
      icon: Zap,
    },
    {
      title: 'CNC Wire Cut EDM',
      desc: 'High-precision wire erosion machining for intricate die profiles, punch shapes, and narrow keyway slots.',
      specs: ['Sub-micron accuracy ±0.003mm', 'Surface finish Ra 0.2 micron', 'Taper cutting up to 30 degrees'],
      icon: Cpu,
    },
    {
      title: 'EDM Spark Erosion & Micro Drilling',
      desc: 'Deep cavity spark erosion machining for hardened tool steel dies, blind holes, and starter holes.',
      specs: ['Copper & graphite electrode spark erosion', 'Zero thermal distortion', 'Hardened steel machining'],
      icon: Zap,
    },
    {
      title: 'Precision Machining & Surface Grinding',
      desc: 'VMC milling, precision boring, surface grinding, and cylindrical grinding for flat datum references.',
      specs: ['Table capacity 1000mm x 600mm', 'Mirror surface grinding finish', 'CMM dimensional verification'],
      icon: Wrench,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-12 py-8">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">TOOLROOM EXCELLENCE</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
          OUR MANUFACTURING CAPABILITIES
        </h1>
        <p className="text-gray-300 text-sm leading-relaxed">
          Comprehensive precision tooling, CNC wire cut EDM, press toolmaking, and machining capabilities.
        </p>
      </div>

      {/* Grid of Capabilities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capList.map((cap, i) => {
          const IconComp = cap.icon;
          return (
            <div
              key={i}
              className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel hover:border-grp-red/60 transition-all space-y-4 shadow-industrial flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="p-3 w-fit rounded-xl bg-grp-black border border-grp-steel text-grp-red">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold text-base uppercase leading-snug">{cap.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">{cap.desc}</p>
              </div>

              <div className="pt-3 border-t border-grp-steel/50 space-y-1.5 text-xs text-gray-300">
                {cap.specs.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-grp-red shrink-0" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="bg-grp-charcoal p-8 rounded-2xl border border-grp-steel text-center space-y-4">
        <h3 className="text-2xl font-black text-white uppercase">NEED CUSTOM CAPACITY FOR YOUR PROJECT?</h3>
        <p className="text-gray-300 text-xs max-w-lg mx-auto">
          Contact Ashok Kumar at GRP Technology Solution to discuss project requirements, tolerances & delivery timelines.
        </p>
        <button
          onClick={() => navigate('/quote')}
          className="bg-grp-red hover:bg-grp-redHover text-white px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-wider shadow-glow-red transition-all"
        >
          REQUEST MANUFACTURING QUOTE
        </button>
      </div>
    </div>
  );
};
