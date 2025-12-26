
import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const GalleryPage = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    { url: 'https://images.unsplash.com/photo-1592308933326-6455a306443c', caption: 'Signature Kinder Pistachio' },
    { url: 'https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6', caption: 'Chocolate Tower Overload' },
    { url: 'https://images.unsplash.com/photo-1519676867240-f03562e64548', caption: 'Stacked Crepes' },
    { url: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f', caption: 'Organic Spanish Latte' },
    { url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699', caption: 'The Lotus Freakshake' },
    { url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733', caption: 'Healthy Acai Vibes' },
    { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085', caption: 'Crafting the Perfect Brew' },
    { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24', caption: 'Cozy Interior Ambiance' },
    { url: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5', caption: 'Waffle Making Magic' },
    { url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31', caption: 'Morning Coffee Ritual' },
    { url: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735', caption: 'Sweet Treats Gallery' },
    { url: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543', caption: 'Plating Perfection' }
  ];

  return (
    <div className="min-h-screen bg-cream pb-24">
      <section className="bg-chocolate py-24 text-center text-white">
        <h1 className="text-5xl font-bold font-montserrat mb-4">Visual <span className="text-coral">Feast</span></h1>
        <p className="text-gray-400">Capturing moments of sweetness and craftsmanship.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className="relative group cursor-pointer overflow-hidden rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-500 bg-white"
              onClick={() => setSelectedImg(img.url)}
            >
              <img 
                src={`${img.url}?auto=format&fit=crop&q=80&w=800`} 
                alt={img.caption} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <p className="text-white font-bold text-lg">{img.caption}</p>
                <div className="flex items-center gap-2 text-coral mt-2">
                  <Maximize2 size={16} /> <span className="text-xs font-bold uppercase tracking-widest">View Large</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-chocolate/95 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-8 right-8 text-white hover:text-coral transition-colors">
            <X size={40} />
          </button>
          <img 
            src={`${selectedImg}?auto=format&fit=crop&q=90&w=1200`} 
            className="max-w-full max-h-[90vh] rounded-3xl shadow-2xl object-contain animate-in zoom-in-95 duration-300" 
            alt="Gallery preview"
          />
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
