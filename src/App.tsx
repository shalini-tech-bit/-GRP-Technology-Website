import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { QuoteProvider } from './context/QuoteContext';
import { OrderProvider } from './context/OrderContext';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AIChatbot } from './components/layout/AIChatbot';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { CartDrawer } from './components/ui/CartDrawer';
import { SearchModal } from './components/ui/SearchModal';
import { CADUploadModal } from './components/ui/CADUploadModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { Showcase3DPage } from './pages/Showcase3DPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { RequestQuotePage } from './pages/RequestQuotePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export function AppContent() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCADUploadOpen, setIsCADUploadOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  // Route parser
  const renderCurrentPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage navigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage navigate={navigate} />;
    }
    if (currentPath.startsWith('/products')) {
      const urlParams = new URLSearchParams(window.location.search);
      const cat = urlParams.get('category') || undefined;
      return <ProductsPage navigate={navigate} initialCategory={cat} />;
    }
    if (currentPath.startsWith('/product/')) {
      const productId = currentPath.split('/product/')[1];
      return (
        <ProductDetailPage
          productId={productId}
          navigate={navigate}
          onOpenCADUpload={() => setIsCADUploadOpen(true)}
        />
      );
    }
    if (currentPath === '/3d-showcase') {
      return <Showcase3DPage navigate={navigate} />;
    }
    if (currentPath === '/capabilities') {
      return <CapabilitiesPage navigate={navigate} />;
    }
    if (currentPath === '/gallery') {
      return <GalleryPage navigate={navigate} />;
    }
    if (currentPath.startsWith('/quote')) {
      const urlParams = new URLSearchParams(window.location.search);
      const preProduct = urlParams.get('product') || undefined;
      return <RequestQuotePage navigate={navigate} preselectedProduct={preProduct} />;
    }
    if (currentPath === '/cart') {
      return <CartPage navigate={navigate} />;
    }
    if (currentPath === '/checkout') {
      return <CheckoutPage navigate={navigate} />;
    }
    if (currentPath === '/account') {
      return <AccountPage navigate={navigate} />;
    }
    if (currentPath.startsWith('/order-tracking')) {
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get('orderId') || undefined;
      return <OrderTrackingPage navigate={navigate} orderIdParam={orderId} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage navigate={navigate} />;
    }
    if (currentPath === '/admin') {
      return <AdminDashboardPage navigate={navigate} />;
    }

    // Default Fallback
    return <HomePage navigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-grp-black text-gray-100 font-sans selection:bg-grp-red selection:text-white">
      {/* Navigation Header */}
      <Header
        currentPath={currentPath}
        navigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Page View */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer navigate={navigate} />

      {/* Floating Widgets */}
      <AIChatbot navigate={navigate} />
      <WhatsAppButton />

      {/* Modals & Side Drawers */}
      <CartDrawer navigate={navigate} />
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        navigate={navigate}
      />
      <CADUploadModal
        isOpen={isCADUploadOpen}
        onClose={() => setIsCADUploadOpen(false)}
        onUploadSuccess={() => {
          navigate('/quote');
        }}
      />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <QuoteProvider>
          <OrderProvider>
            <AppContent />
          </OrderProvider>
        </QuoteProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
