import React, { useState, useMemo } from 'react';
import { useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartOverlay from './components/CartOverlay';
import AdminPanel from './components/AdminPanel';
import AuthModal from './components/AuthModal';
import UserDashboard from './components/UserDashboard';
import { Phone, MessageCircle, Instagram, MapPin, Mail } from 'lucide-react';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { products, categories, settings, cart, clearCart } = useStore();

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const handleCheckout = () => {
    const message = cart.map(item => `${item.name} (x${item.quantity}) - $${item.price * item.quantity}`).join('\n');
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const whatsappUrl = `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`New Order from Ester Boutique:\n\n${message}\n\nTotal: $${total}`)}`;
    window.open(whatsappUrl, '_blank');
    clearCart();
    setIsCartOpen(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'shop':
        return (
          <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-playfair mb-4">Our Collection</h2>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2 text-xs uppercase tracking-widest border transition-all ${selectedCategory === cat
                      ? 'bg-rose-gold text-white border-rose-gold'
                      : 'border-rose-gold/20 text-gray-600 hover:border-rose-gold'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-24 opacity-50 italic">
                No items found in this collection yet.
              </div>
            )}
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-4xl mx-auto px-4 py-24 sm:px-6 lg:px-8 text-center">
            <h2 className="text-5xl font-playfair mb-12">Connect With Us</h2>
            <p className="text-lg italic text-gray-600 mb-16 px-8">
              "Personalized styling experiences, exclusive previews, and bespoke orders. Reach out to our concierge team."
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`} className="flex flex-col items-center group">
                <div className="p-6 bg-white border border-rose-gold/10 rounded-full mb-4 group-hover:bg-rose-gold group-hover:text-white transition-all shadow-sm">
                  <MessageCircle size={32} />
                </div>
                <span className="uppercase tracking-widest text-xs font-bold mb-1">WhatsApp</span>
                <span className="text-gray-500 font-lato">{settings.whatsapp}</span>
              </a>

              <a href={`https://instagram.com/${settings.instagram}`} className="flex flex-col items-center group">
                <div className="p-6 bg-white border border-rose-gold/10 rounded-full mb-4 group-hover:bg-rose-gold group-hover:text-white transition-all shadow-sm">
                  <Instagram size={32} />
                </div>
                <span className="uppercase tracking-widest text-xs font-bold mb-1">Instagram</span>
                <span className="text-gray-500 font-lato">@{settings.instagram}</span>
              </a>

              <div className="flex flex-col items-center group">
                <div className="p-6 bg-white border border-rose-gold/10 rounded-full mb-4 group-hover:bg-rose-gold group-hover:text-white transition-all shadow-sm cursor-default">
                  <MapPin size={32} />
                </div>
                <span className="uppercase tracking-widest text-xs font-bold mb-1">Visit Us</span>
                <span className="text-gray-500 font-lato text-sm">{settings.location}</span>
              </div>
            </div>

            <div className="mt-24 pt-12 border-t border-rose-gold/10 flex justify-center space-x-12 opacity-50">
              <div className="flex items-center space-x-2"><Phone size={16} /> <span className="text-sm font-lato">{settings.whatsapp}</span></div>
              <div className="flex items-center space-x-2"><Mail size={16} /> <span className="text-sm font-lato">hello@esterboutique.com</span></div>
            </div>
          </div>
        );

      case 'admin':
        return <AdminPanel />;

      case 'home':
      default:
        return (
          <>
            <Hero onShopClick={() => setActivePage('shop')} />
            <div className="bg-white py-24 text-center">
              <div className="max-w-3xl mx-auto px-4">
                <span className="text-rose-gold uppercase tracking-[0.4em] text-xs mb-6 block">Our Philosophy</span>
                <h3 className="text-3xl md:text-5xl font-playfair mb-8 leading-tight text-gray-900">Refinement in every stitch, elegance in every silhouette.</h3>
                <p className="text-gray-600 font-lato text-lg leading-relaxed italic">
                  Ester Boutique is more than just a store; it is a celebration of femininity. Each piece is hand-selected and curated to bring out the inner confidence and grace of every woman who wears it.
                </p>
                <div className="w-24 h-px bg-rose-gold mx-auto mt-12"></div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-rose-gold/20">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
        openAuth={() => setIsAuthOpen(true)}
      />

      <main className="animate-fade-in pb-24">
        {renderPage()}
      </main>

      <CartOverlay
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => setIsAuthOpen(true)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <footer className="bg-white border-t border-rose-gold/10 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-playfair text-rose-gold italic mb-4">Ester</h2>
          <div className="flex justify-center space-x-6 mb-8 uppercase tracking-widest text-[10px] text-gray-500">
            <button onClick={() => setActivePage('home')} className="hover:text-rose-gold">Home</button>
            <button onClick={() => setActivePage('shop')} className="hover:text-rose-gold">Shop</button>
            <button onClick={() => setActivePage('contact')} className="hover:text-rose-gold">Contact</button>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            &copy; 2024 Ester Boutique. All Rights Reserved.
          </p>
        </div>
      </footer>

      <CartOverlay
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

export default App;
