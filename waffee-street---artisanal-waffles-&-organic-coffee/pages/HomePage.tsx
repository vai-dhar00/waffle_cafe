
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Coffee, Sparkles, Instagram, ArrowRight, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';
import { getWaffleRecommendation } from '../geminiService';

const HomePage = () => {
  const [mood, setMood] = useState('');
  const [cravings, setCravings] = useState('');
  const [aiResult, setAiResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleRecommend = async () => {
    if (!mood || !cravings) return;
    setLoading(true);
    const result = await getWaffleRecommendation(mood, cravings);
    setAiResult(result);
    setLoading(false);
  };

  const avatars = [
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
  ];

  const instagramImages = [
    "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1573821663912-5b9943a47984?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1521017432531-fbd92d744264?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=600&h=600&fit=crop"
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-cream pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 bg-coral/10 text-coral px-4 py-2 rounded-full text-sm font-bold animate-bounce">
              <Sparkles size={16} /> Best Belgian Waffles in Sharjah
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-chocolate leading-tight font-montserrat">
              Waffle Dreams Meet <span className="text-coral">Coffee Perfection</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-xl">
              Indulge in artisanal desserts and premium organic coffee crafted for those who appreciate the finer things. Your Instagram feed's next superstar is waiting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="bg-coral text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-coral/30 hover:scale-105 transition-transform text-center">
                Explore Menu
              </Link>
              <Link to="/book" className="bg-white text-chocolate border-2 border-chocolate/10 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-cream transition-colors text-center">
                Book a Table
              </Link>
            </div>
            <div className="flex items-center gap-4 text-chocolate font-semibold">
              <div className="flex -space-x-2">
                {avatars.map((url, i) => (
                  <img key={i} src={url} className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="User avatar" />
                ))}
              </div>
              <span>Joined by 10,000+ dessert lovers</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-coral/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gold/20 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=1000" 
              alt="Artisanal Waffle" 
              className="relative z-10 rounded-[3rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 w-full object-cover aspect-[4/5]"
            />
            <div className="absolute bottom-10 right-10 z-20 bg-white p-6 rounded-3xl shadow-2xl animate-float">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-coral rounded-2xl flex items-center justify-center text-white">
                  <Star fill="currentColor" />
                </div>
                <div>
                  <p className="font-bold text-chocolate">4.9/5 Rating</p>
                  <p className="text-xs text-gray-400">Google & Talabat Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-chocolate font-montserrat">Crave the <span className="text-coral">Extraordinary</span></h2>
          <p className="text-gray-500">Handcrafted with passion, served with love.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Waffles', img: 'https://images.unsplash.com/photo-1592308933326-6455a306443c?w=400&h=400&fit=crop', color: 'bg-orange-50' },
            { name: 'Specialty Coffee', img: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=400&h=400&fit=crop', color: 'bg-stone-100' },
            { name: 'Stacked Crepes', img: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=400&fit=crop', color: 'bg-rose-50' },
            { name: 'Freakshakes', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop', color: 'bg-blue-50' },
          ].map((cat, idx) => (
            <Link to="/menu" key={idx} className={`${cat.color} group rounded-[2rem] p-6 text-center hover:scale-105 transition-all`}>
              <img src={cat.img} className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg group-hover:rotate-12 transition-transform" />
              <h3 className="font-bold text-chocolate text-lg">{cat.name}</h3>
              <div className="mt-2 text-coral inline-flex items-center gap-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                View All <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Recommendation Section */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-chocolate rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-coral/10 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-montserrat">
                Not sure what to pick? <br/>
                <span className="text-coral">Let AI decide!</span>
              </h2>
              <p className="text-gray-300">Tell us your mood and we'll match you with the perfect waffle combination.</p>
              <div className="space-y-4">
                <input 
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="How are you feeling? (e.g. Energetic, Romantic, Hungry)" 
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-coral"
                />
                <input 
                  value={cravings}
                  onChange={(e) => setCravings(e.target.value)}
                  placeholder="What flavors do you crave? (e.g. Salty, Fruity, Chocolatey)" 
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-coral"
                />
                <button 
                  onClick={handleRecommend}
                  disabled={loading}
                  className="w-full bg-coral hover:bg-orange-600 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? 'Consulting the Chef...' : <><Sparkles size={20} /> Match My Flavor</>}
                </button>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 min-h-[300px] flex flex-col justify-center text-center">
              {aiResult ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  <div className="w-16 h-16 bg-coral/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="text-coral" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-coral">{aiResult.title}</h3>
                  <p className="text-gray-200">{aiResult.description}</p>
                  <p className="text-xs text-coral font-bold italic">WHY: {aiResult.why}</p>
                </div>
              ) : (
                <div className="opacity-50 space-y-4">
                  <Sparkles className="mx-auto" size={48} />
                  <p>Your recommendation will appear here...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-chocolate font-montserrat">Loved by the <span className="text-coral">Community</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-xl border border-coral/5 relative group hover:-translate-y-2 transition-transform">
                <Quote className="absolute top-6 right-6 text-coral/10 group-hover:text-coral/20 transition-colors" size={48} />
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(review.rating) ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <p className="text-chocolate/80 mb-8 italic">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} className="w-12 h-12 rounded-full border-2 border-coral/20 object-cover" alt={review.author} />
                  <div>
                    <h4 className="font-bold text-chocolate">{review.author}</h4>
                    <p className="text-xs text-gray-400">Review via {review.source}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Instagram */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-chocolate font-montserrat">Share your moments</h2>
          <p className="text-gray-500">Tag us <span className="font-bold text-coral">@WaffeeStreet</span> for a chance to be featured!</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {instagramImages.map((url, i) => (
            <div key={i} className="aspect-square relative group overflow-hidden rounded-2xl">
              <img src={url} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" alt={`Instagram post ${i + 1}`} />
              <div className="absolute inset-0 bg-coral/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" />
              </div>
            </div>
          ))}
        </div>
        <button className="bg-chocolate text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 mx-auto hover:bg-coral transition-colors">
          <Instagram size={24} /> Follow Us on Instagram
        </button>
      </section>
    </div>
  );
};

export default HomePage;
