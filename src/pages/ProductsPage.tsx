import React, { useState, useEffect } from 'react';
import { PRODUCTS_DATA, CATEGORIES_LIST } from '../data/productsData';
import { ProductCard } from '../components/ui/ProductCard';
import { ProductCategory, ProductType } from '../types';
import { Search, Filter, SlidersHorizontal, Grid, List } from 'lucide-react';

interface ProductsPageProps {
  navigate: (path: string) => void;
  initialCategory?: string;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ navigate, initialCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');

  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory);
  }, [initialCategory]);

  let filtered = PRODUCTS_DATA.filter((p) => {
    if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;
    if (selectedType !== 'ALL' && p.type !== selectedType) return false;
    if (
      searchQuery.trim() &&
      !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.sku.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  // Sort logic
  filtered.sort((a, b) => {
    if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      {/* Header Title */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">B2B CATALOGUE</span>
        <h1 className="text-3xl font-black text-white tracking-tight uppercase">
          PRECISION INDUSTRIAL PRODUCT CATALOGUE
        </h1>
        <p className="text-gray-400 text-xs">
          Explore custom press tools, jigs, fixtures, sheet metal components & machine spare parts.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-grp-charcoal p-4 rounded-xl border border-grp-steel flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SKU or product name..."
            className="w-full bg-grp-black border border-grp-steel rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-grp-red"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Product Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-grp-black border border-grp-steel text-gray-200 text-xs font-semibold rounded-lg px-3 py-2 focus:outline-none focus:border-grp-red"
          >
            <option value="ALL">ALL TYPES</option>
            <option value="STANDARD_PRODUCT">STANDARD COMPONENTS</option>
            <option value="CUSTOM_QUOTE_PRODUCT">CUSTOM MADE TO ORDER</option>
          </select>

          {/* Sort Option */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-grp-black border border-grp-steel text-gray-200 text-xs font-semibold rounded-lg px-3 py-2 focus:outline-none focus:border-grp-red"
          >
            <option value="featured">SORT BY: FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
            <option value="name">NAME: A TO Z</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all ${
            selectedCategory === 'ALL'
              ? 'bg-grp-red text-white shadow-glow-red'
              : 'bg-grp-charcoal text-gray-300 hover:bg-grp-steel border border-grp-steel'
          }`}
        >
          ALL CATEGORIES ({PRODUCTS_DATA.length})
        </button>

        {CATEGORIES_LIST.map((cat) => {
          const count = PRODUCTS_DATA.filter((p) => p.category === cat).length;
          const isSel = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all ${
                isSel
                  ? 'bg-grp-red text-white shadow-glow-red'
                  : 'bg-grp-charcoal text-gray-300 hover:bg-grp-steel border border-grp-steel'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-grp-charcoal/50 rounded-2xl border border-grp-steel space-y-3">
          <p className="text-gray-400 text-xs">No products match your current category & filter criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory('ALL');
              setSelectedType('ALL');
              setSearchQuery('');
            }}
            className="text-xs font-bold text-grp-red hover:underline"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} navigate={navigate} />
          ))}
        </div>
      )}
    </div>
  );
};
