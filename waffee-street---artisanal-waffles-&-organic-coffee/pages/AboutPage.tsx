
import React from 'react';
import { Heart, Coffee, ShieldCheck, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="pb-24">
      {/* Story Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover brightness-50"
          alt="Coffee craftsmanship"
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold font-montserrat mb-6">Born from a <span className="text-coral">Passion</span></h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-200">Crafting sweet moments and perfect brews since our very first day in Sharjah.</p>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-4 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-chocolate font-montserrat">The Waffee <span className="text-coral">Mission</span></h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              Waffee Street started with a simple idea: that waffles shouldn't just be food, but an experience. We spent months perfecting our secret Belgian batter recipe to ensure that perfect balance of crispy exterior and light, airy interior.
            </p>
            <p className="text-lg text-gray-500 leading-relaxed">
              But we didn't stop at waffles. We partnered with local organic farms to source our specialty coffee beans, ensuring every cup of Spanish Latte or Flat White supports sustainable practices and delivers unmatched flavor.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-coral/10 rounded-2xl flex items-center justify-center text-coral">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="font-bold text-chocolate">100% Organic</h4>
                <p className="text-sm text-gray-400">Pure, certified organic beans from ethical sources.</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-coral/10 rounded-2xl flex items-center justify-center text-coral">
                  <Heart size={24} />
                </div>
                <h4 className="font-bold text-chocolate">Artisanal Decor</h4>
                <p className="text-sm text-gray-400">Everything plated to perfection for your lens.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6?w=600&h=900&fit=crop" className="rounded-[2rem] shadow-xl mt-12 object-cover" alt="Artisanal Waffle stack" />
            <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=900&fit=crop" className="rounded-[2rem] shadow-xl object-cover" alt="Cafe interior" />
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="bg-chocolate mt-24 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl font-bold font-montserrat">More Than a Cafe. <br/><span className="text-coral">A Community.</span></h2>
            <p className="text-gray-400 text-lg">From late-night study sessions at Al Majaz to family weekend brunches at Nad Al Hamar, we're honored to be your favorite neighborhood spot.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-4">
              <h3 className="text-5xl font-bold text-coral">50k+</h3>
              <p className="font-bold uppercase tracking-widest text-sm text-gray-400">Waffles Served</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-4">
              <h3 className="text-5xl font-bold text-coral">2</h3>
              <p className="font-bold uppercase tracking-widest text-sm text-gray-400">Locations & Counting</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-4">
              <h3 className="text-5xl font-bold text-coral">4.8</h3>
              <p className="font-bold uppercase tracking-widest text-sm text-gray-400">Average Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
