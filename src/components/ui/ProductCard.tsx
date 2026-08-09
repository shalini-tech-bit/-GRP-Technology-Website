import React from 'react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { Box, ShoppingBag, FileText, ArrowRight, ShieldCheck, Camera } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  navigate: (path: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, navigate }) => {
  const { addToCart } = useCart();
  const isCustom = product.type === 'CUSTOM_QUOTE_PRODUCT';

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="group relative bg-grp-charcoal rounded-xl border border-grp-steel hover:border-grp-red/60 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-industrial">
      {/* Image Container */}
      <div
        onClick={handleCardClick}
        className="relative w-full h-48 sm:h-56 bg-grp-black overflow-hidden cursor-pointer"
      >
        <img
          src={product.mainImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/press-tools/press-tool-1.jpg';
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-grp-charcoal via-transparent to-transparent opacity-80" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <span className="bg-grp-black/80 backdrop-blur-md border border-grp-steel text-[10px] font-bold text-gray-200 px-2.5 py-1 rounded-md uppercase tracking-wider">
            {product.category}
          </span>
          {product.isRealPhoto && (
            <span className="bg-emerald-950/90 border border-emerald-600/60 text-emerald-300 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
              <Camera className="w-2.5 h-2.5" />
              <span>REAL GRP PHOTO</span>
            </span>
          )}
        </div>

        {/* 3D Model Badge */}
        {product.has3dModel && (
          <div className="absolute top-3 right-3 bg-grp-red/90 text-white p-1.5 rounded-lg shadow-glow-red z-10" title="360° Interactive 3D Model Available">
            <Box className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <span className="text-[11px] font-mono text-gray-400">SKU: {product.sku}</span>
          <h3
            onClick={handleCardClick}
            className="text-white font-bold text-sm hover:text-grp-red transition-colors cursor-pointer line-clamp-2 leading-snug"
          >
            {product.name}
          </h3>
          <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Technical Material Tag */}
        <div className="text-[11px] text-gray-300 bg-grp-black/50 px-2.5 py-1 rounded border border-grp-steel/40 flex items-center justify-between">
          <span>Material:</span>
          <span className="font-semibold text-white truncate max-w-[150px]">{product.material}</span>
        </div>

        {/* Price & Primary CTA */}
        <div className="pt-2 border-t border-grp-steel/50 flex items-center justify-between gap-2">
          <div>
            {isCustom ? (
              <span className="text-xs font-bold text-amber-400 tracking-wider">PRICE ON REQUEST</span>
            ) : (
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400">PRICE / UNIT</span>
                <span className="text-base font-extrabold text-white">₹{product.price?.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isCustom ? (
              <button
                onClick={() => navigate(`/quote?product=${encodeURIComponent(product.name)}`)}
                className="flex items-center gap-1.5 bg-grp-red hover:bg-grp-redHover text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-glow-red transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>QUOTE</span>
              </button>
            ) : (
              <button
                onClick={() => addToCart(product, 1)}
                className="flex items-center gap-1.5 bg-grp-steel hover:bg-grp-red text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>ADD</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
