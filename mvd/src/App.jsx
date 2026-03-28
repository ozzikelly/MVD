import React, { useState, useMemo, useCallback, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Core UI Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import CategoryCard from './components/CategoryCard';
import ErrorBoundary from './components/ErrorBoundary';
import AiModal from './components/AiModal';

// --- GLOBAL PAGE ROUTING (Lazy Loaded) ---
const LuminaFashionPage = lazy(() => import('./pages/LuminaFashionPage.jsx'));
const LuminaElectronicsPage = lazy(() => import('./pages/LuminaElectronicsPage.jsx'));
const LuminaBeautyCosmeticsPage = lazy(() => import('./pages/LuminaBeautyCosmeticsPage.jsx'));
const LuminaFlashDealsPage = lazy(() => import('./pages/LuminaFlashDealsPage.jsx'));
const LuminaTrendingPage = lazy(() => import('./pages/LuminaTrendingPage.jsx'));
const LuminaGamesToysPage = lazy(() => import('./pages/LuminaGamesToysPage.jsx'));
const LuminaClearancePage = lazy(() => import('./pages/LuminaClearancePage.jsx'));

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [gallery, setGallery] = useState({ hero: '', products: [], categories: [] });

  // 1. ASSET ENGINE
  const fetchGlobalAssets = useCallback(async () => {
    const KEY = "WVBdIXzfffMKgmKZR2vLFRcMNoAejJrPgLErV5Lzy1w"; 
    try {
      const res = await fetch(`https://api.unsplash.com/photos/random?query=luxury-tech-black&count=12&client_id=${KEY}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setGallery({
          hero: data[0].urls.regular,
          products: data.slice(1, 4).map(img => img.urls.small),
          categories: data.slice(4, 10).map(img => img.urls.small)
        });
      }
    } catch (err) { console.error("Lumina API Link Error:", err); }
  }, []);

  useEffect(() => { fetchGlobalAssets(); }, [fetchGlobalAssets]);

  // 2. HANDLERS
  const handleAddToCart = useCallback((product) => {
    setCart((prev) => [...prev, { ...product, instanceId: Date.now() }]);
  }, []);

  // 3. DATA (Home Screen Only)
  const categories = useMemo(() => [
    { id: 1, name: 'Fashion', img: gallery.categories[0] },
    { id: 2, name: 'Electronics', img: gallery.categories[1] },
    { id: 3, name: 'Beauty & Cosmetics', img: gallery.categories[2] },
    { id: 4, name: 'Games & Toys', img: gallery.categories[3] },
    { id: 5, name: 'Trending', img: gallery.categories[4] },
    { id: 6, name: 'Flash Deals', img: gallery.categories[5] },
  ], [gallery.categories]);

  const featuredProducts = useMemo(() => [
    { id: 101, name: "Obsidian Blazer", price: 299, img: gallery.products[0], tag: "New Arrival" },
    { id: 102, name: "Ember Timepiece", price: 850, img: gallery.products[1], tag: "Limited" },
    { id: 103, name: "Aura Boots", price: 420, img: gallery.products[2], tag: "Viral" },
  ], [gallery.products]);

  // 4. ROUTER
  const renderActivePage = () => {
    switch (activeTab) {
      case 'Fashion': return <LuminaFashionPage />;
      case 'Electronics': return <LuminaElectronicsPage />;
      case 'Beauty & Cosmetics': return <LuminaBeautyCosmeticsPage />;
      case 'Trending': return <LuminaTrendingPage />;
      case 'Flash Deals': return <LuminaFlashDealsPage />;
      case 'Games & Toys': return <LuminaGamesToysPage />;
      case 'Clearance': return <LuminaClearancePage />;
      default: return (
        <div className="p-4 md:p-10 space-y-24 pb-20">
          <HeroBanner image={gallery.hero} />
          
          <section className="px-2">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-10 px-2">Collections</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map(cat => (
                <CategoryCard key={cat.id} {...cat} onClick={() => { setActiveTab(cat.name); window.scrollTo(0,0); }} />
              ))}
            </div>
          </section>

          <section className="px-2">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-10 px-2">Featured <span className="text-[#FFD700]">Units</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {featuredProducts.map(prod => (
                <ProductCard 
                  key={prod.id} 
                  product={prod} // PASSING THE WHOLE OBJECT HERE
                  onAdd={handleAddToCart} 
                />
              ))}
            </div>
          </section>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans">
      <Navbar onAiClick={() => setIsAiOpen(true)} cartCount={cart.length} />
      <div className="flex pt-16">
        <aside className="hidden lg:block w-72 h-[calc(100vh-64px)] sticky top-16 border-r border-white/5 bg-[#0a0a0a]/50 backdrop-blur-md">
          <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); window.scrollTo(0,0); }} />
        </aside>

        <main className="flex-1 bg-[#080808]">
          <ErrorBoundary>
            <Suspense fallback={<div className="h-[60vh] flex items-center justify-center"><div className="w-10 h-10 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin" /></div>}>
              <AnimatePresence mode="wait">
                <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                  {renderActivePage()}
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
      <AiModal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </div>
  );
};

export default App;