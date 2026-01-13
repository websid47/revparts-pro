
import React, { useState, useMemo } from 'react';
import { CATEGORIES, INITIAL_PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import ProductCard from './components/ProductCard';
import AIChatbox from './components/AIChatbox';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState<'idle' | 'loading' | 'found' | 'error'>('idle');
  const [userCredits] = useState(1500.00); 

  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Add a brief highlight effect
      element.classList.add('ring-2', 'ring-orange-600', 'ring-offset-4', 'ring-offset-slate-950');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-orange-600', 'ring-offset-4', 'ring-offset-slate-950');
      }, 2000);
    }
  };

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber) return;
    setTrackingResult('loading');
    setTimeout(() => {
      if (trackingNumber.toUpperCase().startsWith('REV')) {
        setTrackingResult('found');
      } else {
        setTrackingResult('error');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Top Banner */}
      <div className="bg-orange-600 text-white text-[10px] py-1 text-center font-bold tracking-[0.2em] uppercase">
        Free Worldwide Express Shipping on Orders Over $1,000
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-slate-800 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="bg-orange-600 p-2 rounded-lg transform -skew-x-12 orange-glow">
                <i className="fas fa-gear text-2xl animate-spin-slow text-white"></i>
              </div>
              <span className="text-2xl font-brand font-black tracking-tighter uppercase italic text-white">
                RevParts<span className="text-orange-600">Pro</span>
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-400">
              <button onClick={() => scrollToSection('inventory')} className="hover:text-orange-600 transition-colors">Shop</button>
              <button onClick={() => scrollToSection('technical')} className="hover:text-orange-600 transition-colors">Support</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-orange-600 transition-colors">About</button>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden sm:flex flex-col items-end border-r border-slate-800 pr-6">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">My Credits</span>
                <span className="text-orange-500 font-brand font-bold">${userCredits.toLocaleString()}</span>
              </div>

              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-slate-400 hover:text-white transition-colors"
              >
                <i className="fas fa-shopping-bag text-xl"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center orange-glow">
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="bg-slate-100 text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-orange-600 hover:text-white transition-all duration-300">
                Account
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-24 pb-48 overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
           <img 
            src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=2000" 
            alt="Engine Parts" 
            className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block bg-orange-600/10 border border-orange-600/30 text-orange-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[0.3em] mb-8">
            Performance Excellence
          </div>
          <h1 className="text-6xl md:text-8xl font-brand font-black text-white mb-8 uppercase tracking-tighter leading-none">
            Built for <span className="text-orange-600 italic">Speed.</span><br/>
            Forged for <span className="text-slate-400">Power.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
            The professional's choice for elite-tier engine components and technical performance hardware.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => scrollToSection('inventory')}
              className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-full font-brand font-bold flex items-center gap-3 transition-all transform hover:scale-105 orange-glow"
            >
              Enter Inventory <i className="fas fa-arrow-right"></i>
            </button>
            <button 
              onClick={() => setIsTrackingOpen(true)}
              className="bg-slate-800/50 backdrop-blur-md hover:bg-slate-700 text-white px-10 py-5 rounded-full font-brand font-bold transition-all border border-slate-700 hover:border-orange-600"
            >
              Track Order
            </button>
          </div>
        </div>
      </header>

      {/* Inventory Header */}
      <section id="inventory" className="max-w-7xl mx-auto px-4 -mt-20 relative z-10 scroll-mt-24 transition-all duration-500 rounded-[2.5rem]">
        <div className="bg-slate-900/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-6 border border-slate-800">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all duration-300 border ${
                    selectedCategory === cat 
                    ? 'bg-orange-600 text-white border-orange-600 orange-glow' 
                    : 'text-slate-400 border-slate-800 hover:border-orange-600 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative w-full lg:w-96">
              <input 
                type="text"
                placeholder="Search engine parts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-orange-600 outline-none transition-all"
              />
              <i className="fas fa-search absolute right-6 top-1/2 -translate-y-1/2 text-slate-600"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Main Inventory Grid */}
      <main className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-brand font-black text-white uppercase tracking-tighter">Current Inventory</h2>
            <div className="h-1 w-24 bg-orange-600 mt-2"></div>
            <p className="text-slate-500 mt-4 font-medium uppercase text-xs tracking-widest">Available Components: {filteredProducts.length}</p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-40 bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-800">
            <div className="bg-slate-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
              <i className="fas fa-search-minus text-4xl text-slate-600"></i>
            </div>
            <h3 className="text-2xl font-brand font-bold text-white uppercase">Part Not Located</h3>
            <p className="text-slate-500 mt-4 max-w-sm mx-auto">We couldn't find any components matching your criteria. Try widening your search parameters.</p>
          </div>
        )}
      </main>

      {/* Technical Support Section */}
      <section id="technical" className="bg-slate-900 py-32 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-block bg-orange-600/20 text-orange-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              AI Technical Assistant
            </div>
            <h2 className="text-5xl font-brand font-black text-white uppercase tracking-tighter mb-8 leading-tight">
              Get Expert <span className="text-orange-600">Guidance</span><br/>for your build.
            </h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              Don't guess with your engine. Our AI Mechanical Assistant is trained on thousands of technical manuals to help you find compatibility and installation specs instantly.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-orange-600/20 p-3 rounded-xl text-orange-600">
                  <i className="fas fa-check-circle"></i>
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase text-sm tracking-widest mb-1">Compatibility Checks</h4>
                  <p className="text-slate-500 text-sm">Verify fitment across thousands of block and head configurations.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-orange-600/20 p-3 rounded-xl text-orange-600">
                  <i className="fas fa-check-circle"></i>
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase text-sm tracking-widest mb-1">Installation Specs</h4>
                  <p className="text-slate-500 text-sm">Get precise torque values and clearance measurements for every part.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-amber-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-950 rounded-[2rem] p-10 border border-slate-800 overflow-hidden">
               <div className="bg-slate-900 rounded-2xl p-6 mb-6">
                  <div className="flex gap-4 items-center mb-4">
                    <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white">
                      <i className="fas fa-robot"></i>
                    </div>
                    <span className="font-brand font-bold text-white uppercase text-xs tracking-widest">Active Assistant</span>
                  </div>
                  <div className="p-4 bg-slate-800 rounded-xl text-slate-400 text-sm italic">
                    "I recommend checking the rod bearing clearances twice before torquing the cap bolts to 50 ft-lbs..."
                  </div>
               </div>
               <button 
                onClick={() => document.getElementById('ai-chat-btn')?.querySelector('button')?.click()}
                className="w-full bg-orange-600 text-white py-4 rounded-xl font-brand font-bold uppercase tracking-widest hover:bg-orange-700 transition-colors shadow-lg"
               >
                 Launch Support Agent
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-brand font-black text-white uppercase mb-12">The RevParts Standard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 hover:border-orange-600 transition-colors">
              <i className="fas fa-shield-alt text-4xl text-orange-600 mb-6"></i>
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Certified Quality</h3>
              <p className="text-slate-500 text-sm">Every part is inspected for tolerance and material integrity before shipment.</p>
            </div>
            <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 hover:border-orange-600 transition-colors">
              <i className="fas fa-bolt text-4xl text-orange-600 mb-6"></i>
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Next Day Logistics</h3>
              <p className="text-slate-500 text-sm">Our global fulfillment centers ensure your build never stalls waiting for hardware.</p>
            </div>
            <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 hover:border-orange-600 transition-colors">
              <i className="fas fa-tools text-4xl text-orange-600 mb-6"></i>
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Lifetime Guarantee</h3>
              <p className="text-slate-500 text-sm">We stand behind the durability of our performance components under any load.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-24 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-orange-600 p-2 rounded-lg transform -skew-x-12">
                <i className="fas fa-gear text-xl text-white"></i>
              </div>
              <span className="text-xl font-brand font-black tracking-tighter uppercase italic text-white">RevPartsPro</span>
            </div>
            <p className="text-sm leading-relaxed mb-8">
              Global pioneers in high-performance engine infrastructure and custom-forged motor components.
            </p>
            <div className="flex gap-4 text-xl">
              <i className="fab fa-instagram hover:text-orange-600 cursor-pointer"></i>
              <i className="fab fa-youtube hover:text-orange-600 cursor-pointer"></i>
              <i className="fab fa-facebook-f hover:text-orange-600 cursor-pointer"></i>
            </div>
          </div>
          
          <div>
            <h4 className="font-brand font-bold mb-8 uppercase text-xs tracking-[0.3em] text-orange-600">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><button onClick={() => scrollToSection('inventory')} className="hover:text-white transition-colors">Inventory</button></li>
              <li><button onClick={() => scrollToSection('technical')} className="hover:text-white transition-colors">Support Lab</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Engineering</button></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase">Affiliates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-brand font-bold mb-8 uppercase text-xs tracking-[0.3em] text-orange-600">Assistance</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Logistics Hub</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Return Protocols</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Fitment Guides</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Warranty</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-brand font-bold mb-8 uppercase text-xs tracking-[0.3em] text-orange-600">Secure Comms</h4>
            <p className="text-xs mb-6 uppercase tracking-widest font-bold">Join the professional network for exclusive part drops.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="OPERATOR EMAIL"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs flex-1 outline-none focus:ring-1 focus:ring-orange-600 font-bold"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-700 p-2 rounded-lg transition-colors text-white">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-16 mt-16 border-t border-slate-900 text-center text-slate-600 text-[10px] font-bold tracking-[0.5em] uppercase">
          © {new Date().getFullYear()} RevParts Pro // Precision Built. Performance Proven.
        </div>
      </footer>

      {/* Tracking Modal */}
      {isTrackingOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={() => setIsTrackingOpen(false)}></div>
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
              <h3 className="text-xl font-brand font-black uppercase text-white tracking-tighter flex items-center gap-3">
                <i className="fas fa-box text-orange-600"></i> Logistics Tracking
              </h3>
              <button onClick={() => { setIsTrackingOpen(false); setTrackingResult('idle'); setTrackingNumber(''); }} className="text-slate-500 hover:text-white">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <div className="p-10">
              <p className="text-slate-400 text-sm mb-8 font-medium">Enter your RevParts tracking identifier (starts with <span className="text-orange-500">REV-</span>) to locate your shipment in our network.</p>
              
              <form onSubmit={handleTrackOrder} className="space-y-6">
                <div className="relative">
                  <input 
                    type="text" 
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="REV-000000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white font-brand font-bold focus:ring-2 focus:ring-orange-600 outline-none transition-all placeholder:text-slate-700"
                  />
                </div>
                
                <button 
                  type="submit"
                  disabled={trackingResult === 'loading'}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-brand font-bold uppercase tracking-widest transition-all orange-glow disabled:opacity-50"
                >
                  {trackingResult === 'loading' ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fas fa-circle-notch animate-spin"></i> Analyzing Network
                    </span>
                  ) : 'Track Shipment'}
                </button>
              </form>

              {trackingResult === 'found' && (
                <div className="mt-10 p-6 bg-slate-950 border border-emerald-500/30 rounded-2xl animate-pulse">
                  <div className="flex items-center gap-4 text-emerald-500 mb-2">
                    <i className="fas fa-shipping-fast text-xl"></i>
                    <span className="font-brand font-bold uppercase text-xs tracking-widest">In Transit</span>
                  </div>
                  <p className="text-white font-bold mb-1">Status: Arriving tomorrow by 10:00 AM</p>
                  <p className="text-slate-500 text-xs">Origin: Fulfillment Center #4 (Global Express)</p>
                </div>
              )}

              {trackingResult === 'error' && (
                <div className="mt-10 p-6 bg-slate-950 border border-red-500/30 rounded-2xl">
                  <div className="flex items-center gap-4 text-red-500 mb-2">
                    <i className="fas fa-exclamation-triangle"></i>
                    <span className="font-brand font-bold uppercase text-xs tracking-widest">Not Located</span>
                  </div>
                  <p className="text-slate-400 text-xs">Tracking ID not recognized in our RevParts system. Please verify your confirmation email.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-slate-950 border-l border-slate-800 shadow-2xl flex flex-col">
              <div className="p-8 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
                <h2 className="text-xl font-brand font-black uppercase tracking-tight text-white">The Garage <span className="text-slate-500 text-sm font-normal ml-2">[{cartCount}]</span></h2>
                <button onClick={() => setIsCartOpen(false)} className="hover:text-orange-600 transition-colors">
                  <i className="fas fa-times text-2xl"></i>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {cart.length > 0 ? (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-6 items-center bg-slate-900/50 p-5 rounded-3xl border border-slate-800 group hover:border-orange-600/50 transition-colors">
                      <div className="w-24 h-24 bg-slate-800 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-700">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-brand font-bold text-white truncate uppercase text-sm tracking-tight">{item.name}</h4>
                        <p className="text-orange-600 font-brand font-bold text-lg mt-1">${item.price.toFixed(2)}</p>
                        <div className="flex items-center gap-4 mt-4">
                          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1">
                            <span className="text-[10px] text-slate-500 uppercase font-bold">Qty</span>
                            <span className="text-xs text-white font-bold">{item.quantity}</span>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors"
                          >
                            Purge Item
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                    <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6">
                      <i className="fas fa-dolly text-4xl text-slate-700"></i>
                    </div>
                    <h3 className="text-xl font-brand font-bold text-white uppercase tracking-widest">Inventory Zero</h3>
                    <p className="text-slate-500 text-xs mt-4 uppercase font-bold tracking-tighter leading-loose">No performance components currently in staging area.</p>
                  </div>
                )}
              </div>

              <div className="p-8 border-t border-slate-800 bg-slate-900/50">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-slate-500 font-brand font-bold uppercase text-xs tracking-widest">Grand Total</span>
                  <span className="text-3xl font-brand font-black text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  disabled={cart.length === 0}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-5 rounded-2xl font-brand font-bold uppercase tracking-[0.2em] transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-xl orange-glow"
                >
                  Authorize Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant */}
      <div id="ai-chat-btn">
        <AIChatbox />
      </div>
    </div>
  );
};

export default App;
