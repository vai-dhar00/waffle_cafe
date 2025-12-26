
import React, { useState } from 'react';
import { Category } from '../types';
import { MENU_ITEMS } from '../constants';
import { Search, Filter, ShoppingBag, Plus } from 'lucide-react';

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['All', ...Object.values(Category)];

  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Menu Header */}
      <section className="bg-chocolate text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="text-5xl font-bold font-montserrat">The <span className="text-coral">Sweet</span> Collection</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Explore our range of handcrafted waffles, organic coffee, and specialty drinks. Every item is a masterpiece.</p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="sticky top-20 z-40 bg-cream/95 backdrop-blur-sm border-b border-coral/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="flex overflow-x-auto pb-2 gap-3 w-full md:w-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat 
                    ? 'bg-coral text-white shadow-lg shadow-coral/30' 
                    : 'bg-white text-chocolate border border-chocolate/5 hover:border-coral/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-chocolate/5 focus:outline-none focus:border-coral transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.isPopular && <span className="bg-coral text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Popular</span>}
                  {item.isNew && <span className="bg-gold text-chocolate text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">New</span>}
                </div>
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-coral shadow-lg hover:bg-coral hover:text-white transition-all transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                  <Plus />
                </button>
              </div>
              <div className="p-8 space-y-4 flex-grow flex flex-col">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-chocolate font-montserrat">{item.name}</h3>
                  <span className="text-coral font-bold text-lg">{item.price} AED</span>
                </div>
                <p className="text-gray-500 text-sm flex-grow">{item.description}</p>
                <div className="pt-4 border-t border-cream flex items-center justify-between">
                  <span className="text-xs font-bold text-chocolate/40 uppercase tracking-widest">{item.category}</span>
                  <button className="text-coral font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Order <ShoppingBag size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24 space-y-4">
            <div className="w-24 h-24 bg-coral/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-coral" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-chocolate">No treats found</h3>
            <p className="text-gray-500">Try searching for something else or browse another category.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default MenuPage;
