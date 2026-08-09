import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../data/productsData';
import { COMPANY_INFO } from '../data/companyInfo';
import { InteractiveProductViewer } from '../components/3d/InteractiveProductViewer';
import { useCart } from '../context/CartContext';
import {
  Box,
  Image as ImageIcon,
  ShoppingBag,
  FileText,
  Upload,
  Phone,
  MessageSquare,
  ShieldCheck,
  Camera,
  ArrowLeft,
  Info,
} from 'lucide-react';

interface ProductDetailPageProps {
  productId: string;
  navigate: (path: string) => void;
  onOpenCADUpload: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  navigate,
  onOpenCADUpload,
}) => {
  const { addToCart } = useCart();
  const product = PRODUCTS_DATA.find((p) => p.id === productId) || PRODUCTS_DATA[0];
  
  // Real product photos are the primary default visual
  const [viewMode, setViewMode] = useState<'PHOTOS' | '3D'>('PHOTOS');
  const [selectedImage, setSelectedImage] = useState<string>(product.mainImage);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(product.material);

  const isCustom = product.type === 'CUSTOM_QUOTE_PRODUCT';

  const handleBuyNow = () => {
    if (isCustom) {
      navigate(`/quote?product=${encodeURIComponent(product.name)}`);
    } else {
      addToCart(product, quantity, selectedMaterial);
      navigate('/checkout');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/products')}
        className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO CATALOGUE</span>
      </button>

      {/* Main Product Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Visuals & Real GRP Photo / 3D View */}
        <div className="lg:col-span-7 space-y-4">
          {/* Dual View Toggle Buttons (Only shown if product has a distinct 3D model) */}
          <div className="flex items-center justify-between gap-2 bg-grp-charcoal p-1.5 rounded-xl border border-grp-steel">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('PHOTOS')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                  viewMode === 'PHOTOS'
                    ? 'bg-grp-red text-white shadow-glow-red'
                    : 'text-gray-300 hover:bg-grp-steel/50'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>[ REAL PHOTOS ]</span>
              </button>

              {product.has3dModel && (
                <button
                  onClick={() => setViewMode('3D')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                    viewMode === '3D'
                      ? 'bg-grp-red text-white shadow-glow-red'
                      : 'text-gray-300 hover:bg-grp-steel/50'
                  }`}
                >
                  <Box className="w-4 h-4" />
                  <span>[ 3D VIEW ]</span>
                </button>
              )}
            </div>

            {product.isRealPhoto && (
              <span className="bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider flex items-center gap-1">
                <Camera className="w-3 h-3" />
                <span>ACTUAL GRP PHOTO</span>
              </span>
            )}
          </div>

          {/* View Container */}
          {viewMode === '3D' && product.has3dModel ? (
            <InteractiveProductViewer
              modelKey={product.model3dKey}
              productName={product.name}
            />
          ) : (
            <div className="space-y-4">
              <div className="w-full h-[400px] md:h-[480px] bg-grp-black rounded-xl border border-grp-steel overflow-hidden shadow-2xl relative">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/press-tools/press-tool-1.jpg';
                  }}
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.realPhotos.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === img ? 'border-grp-red scale-105 shadow-glow-red' : 'border-grp-steel opacity-70'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Specification & Action Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-grp-steel pb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-grp-steel text-gray-200 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                {product.category}
              </span>
              {isCustom ? (
                <span className="bg-amber-950 border border-amber-600/50 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                  CUSTOM MADE TO ORDER
                </span>
              ) : (
                <span className="bg-emerald-950 border border-emerald-600/50 text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                  STANDARD COMPONENT
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight uppercase">
              {product.name}
            </h1>
            <p className="text-xs font-mono text-gray-400">SKU: {product.sku}</p>
          </div>

          {/* Pricing Box */}
          <div className="bg-grp-charcoal p-4 rounded-xl border border-grp-steel">
            {isCustom ? (
              <div className="space-y-1">
                <span className="text-xs text-gray-400 block font-semibold">PRICING STRUCTURE</span>
                <span className="text-xl font-black text-amber-400 tracking-wider block">PRICE ON REQUEST</span>
                <p className="text-[11px] text-gray-400">
                  Custom tooling pricing depends on drawing tolerances, steel grade & quantity requirements.
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 block">STANDARD UNIT PRICE</span>
                  <span className="text-2xl font-black text-white">₹{product.price?.toLocaleString()}</span>
                  <span className="text-[10px] text-gray-400 block">+ {product.gstRate}% B2B GST applicable</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded border border-emerald-600/40 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>IN STOCK</span>
                </div>
              </div>
            )}
          </div>

          {/* Material & Quantity Selectors */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-300 uppercase block">SPECIFIED MATERIAL</label>
              <input
                type="text"
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            {!isCustom && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300 uppercase block">QUANTITY</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-grp-red"
                  />
                  <span className="text-xs text-gray-400">Units</span>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            {isCustom ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => navigate(`/quote?product=${encodeURIComponent(product.name)}`)}
                  className="bg-grp-red hover:bg-grp-redHover text-white py-3 px-4 rounded-xl font-extrabold uppercase text-xs tracking-wider shadow-glow-red flex items-center justify-center gap-2 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>REQUEST A QUOTE</span>
                </button>

                <button
                  onClick={onOpenCADUpload}
                  className="bg-grp-charcoal hover:bg-grp-steel text-white py-3 px-4 rounded-xl font-bold uppercase text-xs tracking-wider border border-grp-steel flex items-center justify-center gap-2 transition-all"
                >
                  <Upload className="w-4 h-4 text-grp-red" />
                  <span>UPLOAD DRAWING</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => addToCart(product, quantity, selectedMaterial)}
                  className="bg-grp-steel hover:bg-grp-red text-white py-3 px-4 rounded-xl font-extrabold uppercase text-xs tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="bg-grp-red hover:bg-grp-redHover text-white py-3 px-4 rounded-xl font-extrabold uppercase text-xs tracking-wider shadow-glow-red flex items-center justify-center gap-2 transition-all"
                >
                  <span>BUY NOW</span>
                </button>
              </div>
            )}

            {/* Direct Communication Buttons */}
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-700/80 hover:bg-emerald-600 text-white py-2.5 rounded-xl font-bold transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WHATSAPP</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 bg-grp-charcoal border border-grp-steel text-white py-2.5 rounded-xl font-bold hover:bg-grp-steel transition-all"
              >
                <Phone className="w-4 h-4 text-grp-red" />
                <span>CALL NOW</span>
              </a>
            </div>
          </div>

          {/* Technical Requirements Table */}
          <div className="bg-grp-charcoal rounded-xl border border-grp-steel p-4 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-grp-steel pb-2">
              TECHNICAL SPECIFICATIONS
            </h3>
            <div className="space-y-2 text-xs">
              {Object.entries(product.technicalSpecs).map(([key, val]) => (
                <div key={key} className="flex justify-between border-b border-grp-steel/40 pb-1 text-gray-300">
                  <span className="text-gray-400">{key}</span>
                  <span className="font-semibold text-white">{val}</span>
                </div>
              ))}
              <div className="flex justify-between border-b border-grp-steel/40 pb-1 text-gray-300">
                <span className="text-gray-400">Lead Time</span>
                <span className="font-semibold text-white">{product.leadTime}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span className="text-gray-400">Customization</span>
                <span className="font-semibold text-white">Available as per customer requirement</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
