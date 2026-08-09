import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../../data/productsData';
import { Product } from '../../types';
import { Search, X, Box, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  navigate: (path: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, navigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = query.trim()
    ? PRODUCTS_DATA.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.sku.toLowerCase().includes(query.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (productId: string) => {
    navigate(`/product/${productId}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="w-full max-w-2xl bg-grp-black border border-grp-steel rounded-2xl overflow-hidden shadow-2xl animate-fadeIn">
        {/* Search Header */}
        <div className="p-4 bg-grp-charcoal border-b border-grp-steel flex items-center gap-3">
          <Search className="w-5 h-5 text-grp-red shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search press tools, jigs, fixtures, sheet metal components..."
            className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none text-sm font-medium"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-grp-steel/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-[380px] overflow-y-auto p-4 space-y-2">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-gray-400 text-xs">
              Type keywords such as <span className="text-white font-bold">"Progressive Die"</span>, <span className="text-white font-bold">"Welding Fixture"</span>, or <span className="text-white font-bold">"Bracket"</span>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-xs">
              No products found matching "{query}". Try another search term.
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => handleSelect(product.id)}
                className="p-3 rounded-xl bg-grp-charcoal/80 border border-grp-steel hover:border-grp-red/50 transition-all flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover bg-grp-black shrink-0"
                  />
                  <div className="truncate">
                    <span className="text-[10px] text-grp-red font-bold uppercase tracking-wider block">
                      {product.category}
                    </span>
                    <h4 className="text-white font-bold text-xs group-hover:text-grp-red transition-colors truncate">
                      {product.name}
                    </h4>
                    <span className="text-[11px] text-gray-400 font-mono">SKU: {product.sku}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {product.type === 'CUSTOM_QUOTE_PRODUCT' ? (
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-600/40">
                      GET QUOTE
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-white">₹{product.price?.toLocaleString()}</span>
                  )}
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-grp-red group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
