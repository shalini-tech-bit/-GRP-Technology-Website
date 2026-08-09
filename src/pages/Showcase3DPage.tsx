import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../data/productsData';
import { InteractiveProductViewer } from '../components/3d/InteractiveProductViewer';
import { Box, FileText, ArrowRight, Camera, Image as ImageIcon } from 'lucide-react';

interface Showcase3DPageProps {
  navigate: (path: string) => void;
}

export const Showcase3DPage: React.FC<Showcase3DPageProps> = ({ navigate }) => {
  // Only display products that have a unique, distinct 3D model
  const showcaseProducts = PRODUCTS_DATA.filter((p) => p.has3dModel);

  // Active view mode per product id
  const [viewModes, setViewModes] = useState<Record<string, '3D' | 'PHOTO'>>({});

  const toggleViewMode = (productId: string, mode: '3D' | 'PHOTO') => {
    setViewModes((prev) => ({ ...prev, [productId]: mode }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-12 py-8">
      {/* Header Banner */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-grp-red/20 border border-grp-red/40 text-xs font-bold text-grp-red">
          <Box className="w-4 h-4" />
          <span>360° INTERACTIVE WEBGL SHOWCASE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
          3D ENGINEERING SHOWCASE
        </h1>
        <p className="text-gray-300 text-sm leading-relaxed">
          Examine flagship industrial tooling, progressive dies, jigs, fixtures, and machine spare assemblies in full 360-degree interactive 3D alongside actual product photography.
        </p>
      </div>

      {/* Grid of Distinct 3D & Photo Showcase Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {showcaseProducts.map((product) => {
          const currentMode = viewModes[product.id] || '3D';

          return (
            <div
              key={product.id}
              className="bg-grp-charcoal rounded-2xl border border-grp-steel overflow-hidden shadow-2xl p-6 space-y-4 flex flex-col justify-between"
            >
              {/* Card Header Toolbar with Dual View Switcher */}
              <div className="flex items-center justify-between gap-2 border-b border-grp-steel pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-grp-red uppercase tracking-wider bg-grp-black px-2.5 py-1 rounded border border-grp-steel">
                    {product.category}
                  </span>
                  <span className="text-xs font-mono text-gray-400">SKU: {product.sku}</span>
                </div>

                <div className="flex items-center gap-1.5 bg-grp-black p-1 rounded-lg border border-grp-steel">
                  <button
                    onClick={() => toggleViewMode(product.id, '3D')}
                    className={`px-3 py-1 rounded text-[11px] font-bold uppercase transition-all flex items-center gap-1.5 ${
                      currentMode === '3D'
                        ? 'bg-grp-red text-white shadow-glow-red'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>3D MODEL</span>
                  </button>

                  <button
                    onClick={() => toggleViewMode(product.id, 'PHOTO')}
                    className={`px-3 py-1 rounded text-[11px] font-bold uppercase transition-all flex items-center gap-1.5 ${
                      currentMode === 'PHOTO'
                        ? 'bg-grp-red text-white shadow-glow-red'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>REAL PHOTO</span>
                  </button>
                </div>
              </div>

              {/* View Container: Distinct 3D Model vs Real Photo */}
              {currentMode === '3D' ? (
                <InteractiveProductViewer
                  modelKey={product.model3dKey}
                  productName={product.name}
                  className="h-[360px]"
                />
              ) : (
                <div className="w-full h-[360px] bg-grp-black rounded-xl border border-grp-steel overflow-hidden relative">
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/press-tools/press-tool-1.jpg';
                    }}
                  />
                  {product.isRealPhoto && (
                    <span className="absolute top-3 left-3 bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider flex items-center gap-1">
                      <Camera className="w-3 h-3" />
                      <span>ACTUAL GRP PHOTO</span>
                    </span>
                  )}
                </div>
              )}

              {/* Product Info */}
              <div className="space-y-3 pt-2">
                <h3 className="text-white font-bold text-lg leading-tight uppercase">{product.name}</h3>
                <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
                  {product.description}
                </p>

                {/* Technical Material */}
                <div className="text-xs text-gray-300 bg-grp-black p-2.5 rounded-lg border border-grp-steel flex justify-between items-center">
                  <span className="text-gray-400">Material Specification:</span>
                  <span className="font-semibold text-white">{product.material}</span>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="flex items-center gap-1.5 bg-grp-steel hover:bg-grp-steel/80 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all"
                  >
                    <span>VIEW PRODUCT DETAILS</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => navigate(`/quote?product=${encodeURIComponent(product.name)}`)}
                    className="flex items-center gap-1.5 bg-grp-red hover:bg-grp-redHover text-white px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase shadow-glow-red transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>REQUEST QUOTE</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
