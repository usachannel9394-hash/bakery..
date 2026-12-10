import { useEffect, useState } from 'react';
import { type PageId, type Product } from './data/catalog';
import {
  addMultipleToCart,
  addToCart,
  getCartTotals,
  updateCartQuantity,
  type CartItem,
} from './utils/storeLogic';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'natureglow_organics_bag_v1';
const VALID_PAGES: PageId[] = ['home', 'about', 'products', 'services', 'gallery', 'contact'];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function loadSavedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.productId === 'string' && typeof item?.quantity === 'number' && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [cart]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(next)) {
        setActivePage(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => addToCart(prev, product.id, quantity));
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1400);
  };

  const handleAddMultipleToCart = (productIds: string[]) => {
    setCart((prev) => addMultipleToCart(prev, productIds));
  };

  const handleUpdateQuantity = (productId: string, nextQty: number) => {
    setCart((prev) => updateCartQuantity(prev, productId, nextQty));
  };

  const { totalItems } = getCartTotals(cart);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8E9] text-[#342D26]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onSelectProduct={setSelectedProduct}
            recentlyAddedId={recentlyAddedId}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {activePage === 'products' && (
          <ProductsPage
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onSelectProduct={setSelectedProduct}
            recentlyAddedId={recentlyAddedId}
          />
        )}
        {activePage === 'services' && (
          <ServicesPage
            onAddMultipleToCart={handleAddMultipleToCart}
            onSelectProduct={setSelectedProduct}
          />
        )}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigateTo} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={() => setCart([])}
        onBrowseProducts={() => navigateTo('products')}
      />
    </div>
  );
}
