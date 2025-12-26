
import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-white pt-24 pb-16 text-center border-b border-coral/5">
        <h1 className="text-5xl font-bold text-chocolate font-montserrat mb-4">Say Hello!</h1>
        <p className="text-gray-500">We'd love to hear from you. Feedback, inquiries, or just a virtual hi.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="space-y-8 lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-lg space-y-6">
              <h3 className="text-2xl font-bold text-chocolate font-montserrat">Direct Contact</h3>
              
              <div className="flex items-center gap-4 text-chocolate group">
                <div className="w-12 h-12 bg-coral/10 rounded-2xl flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Call Us</p>
                  <p className="font-bold">+971 6 555 1234</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-chocolate group">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">WhatsApp</p>
                  <p className="font-bold">+971 50 123 4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-chocolate group">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Email Us</p>
                  <p className="font-bold">hello@waffiestreet.ae</p>
                </div>
              </div>
            </div>

            <div className="bg-coral text-white p-8 rounded-3xl shadow-xl space-y-4">
              <h3 className="text-xl font-bold font-montserrat">Business Hours</h3>
              <div className="space-y-2 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>Sun - Thu</span>
                  <span>8:00 AM - 12:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Fri - Sat</span>
                  <span>8:00 AM - 1:00 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl">
            <h3 className="text-3xl font-bold text-chocolate font-montserrat mb-8">Send an Inquiry</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-chocolate">Your Name</label>
                <input required className="w-full px-4 py-3 rounded-xl bg-cream/50 border-none focus:ring-2 focus:ring-coral transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-chocolate">Email Address</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl bg-cream/50 border-none focus:ring-2 focus:ring-coral transition-all" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-chocolate">Subject</label>
                <select className="w-full px-4 py-3 rounded-xl bg-cream/50 border-none focus:ring-2 focus:ring-coral transition-all">
                  <option>General Feedback</option>
                  <option>Catering Request</option>
                  <option>Employment</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-chocolate">Your Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl bg-cream/50 border-none focus:ring-2 focus:ring-coral transition-all" />
              </div>
              <div className="md:col-span-2">
                <button className="w-full bg-chocolate text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-coral transition-all shadow-xl shadow-chocolate/20">
                  <Send size={20} /> Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Map Strip */}
      <section className="h-96 w-full grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
         <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14431.234!2d55.385!3d25.325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f595!2sSharjah!5e0!3m2!1sen!2sae!4v163456789" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default ContactPage;
