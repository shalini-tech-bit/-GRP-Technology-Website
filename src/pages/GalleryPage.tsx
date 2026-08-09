import React, { useState } from 'react';
import { LightboxModal } from '../components/ui/LightboxModal';
import { Maximize2 } from 'lucide-react';

interface GalleryPageProps {
  navigate: (path: string) => void;
}

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  isRealPhoto: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-0',
    title: 'High-Precision Industrial Machine Tooling Block',
    category: 'PRECISION TOOLING',
    image: '/precision-tooling/precision.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-1',
    title: 'Progressive Stamping Press Tool Die Assembly',
    category: 'PRESS TOOLS',
    image: '/press-tools/press-tool-1.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-2',
    title: 'Compound Piercing & Blanking Tooling',
    category: 'PRESS TOOLS',
    image: '/press-tools/press-tool-2.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-3',
    title: 'Precision Die Punch Plate & Guide Pillars',
    category: 'PRESS TOOLS',
    image: '/press-tools/press-tool-3.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-4',
    title: 'VMC CNC Heavy Machining Milling Fixture (Photo 1)',
    category: 'JIGS & FIXTURES',
    image: '/jig-and-fixture/jig-and-fixture-1.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-5',
    title: 'Multi-Station Batch Manufacturing Jig (Photo 2)',
    category: 'JIGS & FIXTURES',
    image: '/jig-and-fixture/jig-and-fixture-2.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-6',
    title: 'Hardened Steel Locating Pad & Clamping Setup (Photo 3)',
    category: 'JIGS & FIXTURES',
    image: '/jig-and-fixture/jig-and-fixture-3.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-6b',
    title: 'Precision VMC Modular Milling Jig Setup (Photo 4)',
    category: 'JIGS & FIXTURES',
    image: '/jig-and-fixture/jig-and-fixture-4.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-6c',
    title: 'Heavy Machining Clamping Baseplate (Photo 5)',
    category: 'JIGS & FIXTURES',
    image: '/jig-and-fixture/jig-and-fixture-5.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-6d',
    title: 'Toolroom Production Fixture Assembly (Photo 6)',
    category: 'JIGS & FIXTURES',
    image: '/jig-and-fixture/jig-and-fixture-6.jpg',
    isRealPhoto: true,
  },
  {
    id: 'g-7',
    title: 'Automotive Frame Robotic Welding Fixture',
    category: 'WELDING',
    image: '/welding-fixture/welding-fixture.jpg',
    isRealPhoto: true,
  },
];

export const GalleryPage: React.FC<GalleryPageProps> = () => {
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = ['ALL', 'PRECISION TOOLING', 'PRESS TOOLS', 'JIGS & FIXTURES', 'WELDING'];

  const filtered = selectedCat === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCat);

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      {/* Header */}
      <div className="text-center space-y-2 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">ENGINEERING MEDIA</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
          GRP MANUFACTURING GALLERY
        </h1>
        <p className="text-gray-300 text-sm">
          Real product photography of custom press tools, jigs, fixtures, and precision tooling.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
              selectedCat === cat
                ? 'bg-grp-red text-white shadow-glow-red'
                : 'bg-grp-charcoal text-gray-300 hover:bg-grp-steel border border-grp-steel'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => openLightbox(idx)}
            className="group relative bg-grp-charcoal rounded-xl border border-grp-steel overflow-hidden shadow-industrial cursor-pointer"
          >
            <div className="w-full h-56 bg-grp-black overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-grp-black via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 rounded-full bg-grp-red/90 text-white shadow-glow-red">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>

              {/* Real GRP Badge */}
              {item.isRealPhoto && (
                <span className="absolute top-3 left-3 bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  REAL GRP PHOTO
                </span>
              )}
            </div>

            <div className="p-3 bg-grp-charcoal border-t border-grp-steel">
              <span className="text-[10px] font-bold text-grp-red uppercase tracking-wider block">
                {item.category}
              </span>
              <h4 className="text-white font-bold text-xs truncate mt-0.5">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={filtered.map((f) => f.image)}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </div>
  );
};
