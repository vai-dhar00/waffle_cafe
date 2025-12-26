
import React from 'react';
import { LOCATIONS } from '../constants';
import { MapPin, Clock, Car, Phone, ExternalLink } from 'lucide-react';

const LocationsPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-coral py-24 px-4 text-center">
        <h1 className="text-5xl font-bold text-white mb-6 font-montserrat tracking-tight">Visit Us</h1>
        <p className="text-white/80 max-w-xl mx-auto text-lg">Whether you're in the heart of Sharjah or browsing Nad Al Hamar, a sweet escape is always nearby.</p>
      </section>

      {/* Locations List */}
      <section className="max-w-7xl mx-auto px-4 py-24 space-y-24">
        {LOCATIONS.map((loc, idx) => (
          <div key={loc.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            <div className={`space-y-8 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="inline-block bg-coral/10 text-coral px-4 py-2 rounded-full text-sm font-bold">
                Branch #{idx + 1}
              </div>
              <h2 className="text-4xl font-bold text-chocolate font-montserrat">{loc.name}</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center flex-shrink-0 text-coral">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-chocolate">Address</h4>
                    <p className="text-gray-500">{loc.address}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center flex-shrink-0 text-coral">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-chocolate">Opening Hours</h4>
                    <p className="text-gray-500">{loc.hours}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center flex-shrink-0 text-coral">
                    <Car size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-chocolate">Parking</h4>
                    <p className="text-gray-500">{loc.parking}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center flex-shrink-0 text-coral">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-chocolate">Contact</h4>
                    <p className="text-gray-500">{loc.phone}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="bg-chocolate text-white px-8 py-3 rounded-xl font-bold hover:bg-coral transition-all flex items-center gap-2">
                  <MapPin size={18} /> Get Directions
                </button>
                <button className="border-2 border-chocolate/10 px-8 py-3 rounded-xl font-bold hover:bg-cream transition-all flex items-center gap-2">
                  Call Now <ExternalLink size={18} />
                </button>
              </div>
            </div>

            <div className={`relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-cream ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <iframe 
                src={loc.mapUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title={loc.name}
              ></iframe>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LocationsPage;
