import React, { useState, useMemo, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Core UI Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import CategoryCard from './components/CategoryCard';
import ErrorBoundary from './components/ErrorBoundary';
import AiModal from './components/AiModal';

// FIXED: Lazy Loaded Pages with exact paths
// Ensure these files exist in src/pages/ with these EXACT names
const LuminaFashionPage = lazy(() => import('./pages/LuminaFashionPage').catch(() => ({ default: () => <PageMissing name="Fashion" /> })));
const LuminaElectronicsPage = lazy(() => import('./pages/LuminaElectronicsPage').catch(() => ({ default: () => <PageMissing name="Electronics" /> })));
const LuminaBeautyCosmeticsPage = lazy(() => import('./pages/LuminaBeautyCosmeticsPage').catch(() => ({ default: () => <PageMissing name="Beauty" /> })));
const LuminaFlashDealsPage = lazy(() => import('./pages/LuminaFlashDealsPage').catch(() => ({ default: () => <PageMissing name="Flash Deals" /> })));

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // --- Handlers ---
  const toggleSidebar = useCallback(() => setIsSidebarOpen(prev => !prev), []);
  const toggleAi = useCallback(() => setIsAiOpen(prev => !prev), []);

  const handleAddToCart = useCallback((product) => {
    setCart((prev) => [...prev, { ...product, instanceId: Date.now() }]);
  }, []);

  // --- Router Logic ---
  const renderContent = () => {
    switch (activeTab) {
      case 'Fashion': return <LuminaFashionPage />;
      case 'Electronics': return <LuminaElectronicsPage />;
      case 'Beauty & Cosmetics': return <LuminaBeautyCosmeticsPage />;
      case 'Flash Deals': return <LuminaFlashDealsPage />;
      default: return <HomePageView categories={categories} products={products} onAdd={handleAddToCart} />;
    }
  };

  // --- Memoized Data ---
  const categories = useMemo(() => [
    { id: 1, name: 'Luxury Watches', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400' },
    { id: 2, name: 'Streetwear', img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=400' },
    { id: 3, name: 'Fragrance', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=400' },
    { id: 4, name: 'Accessories', img: 'https://images.unsplash.com/photo-1511406361295-0a1ff814c0ce?q=80&w=400' },
  ], []);

  const products = useMemo(() => [
    { id: 101, name: "Midnight Obsidian Blazer", price: 299, rating: 4.8, img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=500" },
    { id: 102, name: "Gold Ember Timepiece", price: 850, rating: 5.0, img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=500" },
    { id: 103, name: "Aura Leather Boots", price: 420, rating: 4.7, img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=500" },
  ], []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-[#FFD700]/30 overflow-x-hidden">
      <Navbar onMenuClick={toggleSidebar} onAiClick={toggleAi} cartCount={cart.length} />
      
      <div className="flex pt-16 relative">
        {/* SIDEBAR */}
        <aside className={`
          fixed inset-y-0 left-0 z-[120] w-72 bg-[#0d0d0d] border-r border-white/5
          transform transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)]
          lg:translate-x-0 lg:static lg:block pt-16 lg:pt-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <ErrorBoundary>
            <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} />
          </ErrorBoundary>
        </aside>

        {/* BACKDROP */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] lg:hidden"
              onClick={() => setIsSidebarOpen(false)} 
            />
          )}
        </AnimatePresence>

        {/* MAIN */}
        <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'lg:ml-0' : ''}`}>
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Suspense fallback={<PageLoader />}>
                  {renderContent()}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </ErrorBoundary>
        </main>
      </div>

      <AiModal isOpen={isAiOpen} onClose={toggleAi} />
    </div>
  );
};

// --- Sub-Components ---
const HomePageView = ({ categories, products, onAdd }) => (
  <div className="p-4 md:p-8 space-y-16"> {/* Added spacing to fix text clumping */}
    <HeroBanner />
    
    <section>
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <span className="w-1.5 h-6 bg-[#FFD700] rounded-full"></span> Collections
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {categories.map(cat => <CategoryCard key={cat.id} {...cat} />)}
      </div>
    </section>

    <section>
      <h2 className="text-xl font-semibold mb-8 flex items-center gap-2">
        <span className="w-1.5 h-6 bg-[#FFD700] rounded-full"></span> Featured Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {products.map(prod => (
          <ProductCard key={prod.id} product={prod} onAdd={onAdd} />
        ))}
      </div>
    </section>
  </div>
);

const PageLoader = () => (
  <div className="h-[60vh] flex flex-col items-center justify-center">
    <div className="w-10 h-10 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin mb-4" />
    <p className="text-[10px] uppercase tracking-widest text-[#FFD700] font-black italic">Initializing Module...</p>
  </div>
);

const PageMissing = ({ name }) => (
  <div className="h-[60vh] flex flex-col items-center justify-center text-center p-10">
    <h1 className="text-white/10 text-6xl font-black italic uppercase tracking-tighter">{name}</h1>
    <p className="text-[#FFD700] text-xs font-mono uppercase mt-4">Module not found in src/pages/</p>
  </div>
);

export default App;