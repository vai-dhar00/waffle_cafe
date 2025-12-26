
import React, { useState } from 'react';
import { Calendar, Users, Clock, MessageSquare, CheckCircle } from 'lucide-react';

const BookingPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-8 animate-bounce">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-4xl font-bold text-chocolate mb-4">Reservation Requested!</h1>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          We've received your request. Our team will contact you shortly to confirm your table. Get ready for something sweet!
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-coral text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors"
        >
          Make Another Booking
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-24">
      <section className="bg-coral pt-24 pb-48 text-center text-white">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-bold font-montserrat mb-6">Book Your Table</h1>
          <p className="text-white/80 text-lg">Planning a birthday celebration or a group study session? Reserve your spot at Waffee Street.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 -mt-32">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-5">
          <div className="md:col-span-2 bg-chocolate p-12 text-white flex flex-col justify-between">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold font-montserrat">Why Book?</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-coral/20 flex items-center justify-center text-coral flex-shrink-0">
                    <CheckCircle size={18} />
                  </div>
                  <p className="text-sm text-gray-300">Skip the queue during peak weekend hours.</p>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-coral/20 flex items-center justify-center text-coral flex-shrink-0">
                    <CheckCircle size={18} />
                  </div>
                  <p className="text-sm text-gray-300">Special setups for birthdays & anniversaries.</p>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-coral/20 flex items-center justify-center text-coral flex-shrink-0">
                    <CheckCircle size={18} />
                  </div>
                  <p className="text-sm text-gray-300">Quiet corners for focused student groups.</p>
                </li>
              </ul>
            </div>
            <div className="pt-12">
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Follow the dream</p>
              <p className="text-coral font-bold mt-1">@WaffeeStreet</p>
            </div>
          </div>

          <div className="md:col-span-3 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate">Full Name</label>
                  <input required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate">Phone Number</label>
                  <input required type="tel" placeholder="+971 -- --- ----" className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-chocolate">Select Location</label>
                <select required className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors bg-white">
                  <option value="">Choose a branch</option>
                  <option value="sharjah">Sharjah Al Majaz</option>
                  <option value="dubai">Nad Al Hamar</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate flex items-center gap-2"><Calendar size={14}/> Date</label>
                  <input required type="date" className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate flex items-center gap-2"><Clock size={14}/> Time</label>
                  <input required type="time" className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate flex items-center gap-2"><Users size={14}/> Guests</label>
                  <input required type="number" min="1" max="20" placeholder="1-20" className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-chocolate flex items-center gap-2"><MessageSquare size={14}/> Special Requests</label>
                <textarea rows={3} placeholder="Birthday surprise, dietary notes, etc." className="w-full px-4 py-3 rounded-xl border border-cream focus:outline-none focus:border-coral transition-colors" />
              </div>

              <button className="w-full bg-coral text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-coral/30 hover:bg-orange-600 transition-all">
                Submit Reservation Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;
