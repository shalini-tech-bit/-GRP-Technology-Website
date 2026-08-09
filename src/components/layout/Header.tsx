import React, { useState } from 'react';
import { COMPANY_INFO } from '../../data/companyInfo';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import {
  Phone,
  Mail,
  ShoppingBag,
  User,
  Menu,
  X,
  FileText,
  Search,
  ShieldAlert,
} from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { user, isAdmin, toggleAdminMode } = useAuth();

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: '/about' },
    { label: 'PRODUCTS', path: '/products' },
    { label: 'CAPABILITIES', path: '/capabilities' },
    { label: '3D SHOWCASE', path: '/3d-showcase' },
    { label: 'GALLERY', path: '/gallery' },
    { label: 'REQUEST QUOTE', path: '/quote' },
    { label: 'CONTACT', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-grp-black/95 backdrop-blur-md border-b border-grp-steel/60">
      {/* Top Bar for B2B Contact Info & Admin Toggle */}
      <div className="bg-grp-charcoal/90 border-b border-grp-steel/40 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-300">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-grp-red transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-grp-red" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-gray-600 hidden sm:inline">•</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-grp-red transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-grp-red" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-[11px]">Ludhiana, Punjab, India</span>
            <button
              onClick={toggleAdminMode}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] uppercase font-bold transition-all ${
                isAdmin
                  ? 'bg-grp-red text-white shadow-glow-red'
                  : 'bg-grp-steel/60 text-gray-300 hover:bg-grp-steel'
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              {isAdmin ? 'ADMIN ACTIVE' : 'ADMIN PORTAL'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Company Logo */}
        <div
          onClick={() => handleNavClick('/')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img
            src="/assets/logo.png"
            alt={COMPANY_INFO.name}
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div>
            <span className="text-lg font-black tracking-tight text-white block group-hover:text-grp-red transition-colors leading-tight">
              GRP TECHNOLOGY
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-gray-400 block">
              SOLUTION
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-semibold uppercase tracking-wider">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path;
            return (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`relative py-1 transition-colors ${
                  isActive ? 'text-grp-red font-bold' : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-grp-red rounded-full shadow-glow-red" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-lg bg-grp-charcoal border border-grp-steel text-gray-300 hover:text-white hover:border-grp-red transition-all"
            title="Search Catalogue"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Cart Counter */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-lg bg-grp-charcoal border border-grp-steel text-gray-300 hover:text-white hover:border-grp-red transition-all"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-grp-red text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-glow-red animate-pulse">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* User Account / Admin Button */}
          <button
            onClick={() => handleNavClick(isAdmin ? '/admin' : '/account')}
            className="p-2 rounded-lg bg-grp-charcoal border border-grp-steel text-gray-300 hover:text-white hover:border-grp-red transition-all hidden sm:flex items-center gap-1.5 text-xs font-semibold"
            title={user ? user.name : 'Account Login'}
          >
            <User className="w-4 h-4 text-grp-red" />
            <span className="max-w-[100px] truncate">{isAdmin ? 'ADMIN' : user ? user.name.split(' ')[0] : 'SIGN IN'}</span>
          </button>

          {/* Header CTA: REQUEST A QUOTE */}
          <button
            onClick={() => handleNavClick('/quote')}
            className="hidden sm:flex items-center gap-2 bg-grp-red hover:bg-grp-redHover text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-glow-red transition-all transform hover:-translate-y-0.5"
          >
            <FileText className="w-4 h-4" />
            <span>REQUEST A QUOTE</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-grp-charcoal border border-grp-steel text-gray-300 hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-grp-black/98 border-b border-grp-steel px-4 py-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`text-left py-2.5 px-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors ${
                  currentPath === link.path
                    ? 'bg-grp-red text-white'
                    : 'text-gray-300 hover:bg-grp-charcoal hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-grp-steel/60 flex flex-col gap-3">
            <button
              onClick={() => handleNavClick('/quote')}
              className="w-full flex items-center justify-center gap-2 bg-grp-red text-white py-3 rounded-xl font-bold uppercase tracking-wider text-xs shadow-glow-red"
            >
              <FileText className="w-4 h-4" />
              <span>REQUEST A QUOTE</span>
            </button>
            <button
              onClick={() => handleNavClick(isAdmin ? '/admin' : '/account')}
              className="w-full flex items-center justify-center gap-2 bg-grp-charcoal border border-grp-steel text-white py-2.5 rounded-xl font-bold uppercase text-xs"
            >
              <User className="w-4 h-4 text-grp-red" />
              <span>{isAdmin ? 'ADMIN DASHBOARD' : user ? 'MY ACCOUNT' : 'SIGN IN / REGISTER'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
