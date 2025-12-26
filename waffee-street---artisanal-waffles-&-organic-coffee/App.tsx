
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Coffee, Home as HomeIcon, MapPin, 
  Image as ImageIcon, BookOpen, Phone, Instagram, 
  ChevronRight, Heart, Star, ShoppingBag, Send
} from 'lucide-react';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import LocationsPage from './pages/LocationsPage';
import GalleryPage from './pages/GalleryPage';
import BookingPage from './pages/BookingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <HomeIcon size={18} /> },
    { name: 'About', path: '/about', icon: <Heart size={18} /> },
    { name: 'Menu', path: '/menu', icon: <BookOpen size={18} /> },
    { name: 'Locations', path: '/locations', icon: <MapPin size={18} /> },
    { name: 'Gallery', path: '/gallery', icon: <ImageIcon size={18} /> },
    { name: 'Book', path: '/book', icon: <Star size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Phone size={18} /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-coral/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-coral p-2 rounded-xl group-hover:rotate-12 transition-transform">
              <Coffee className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold text-chocolate font-montserrat tracking-tight">
              Waffee <span className="text-coral">Street</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  location.pathname === link.path 
                  ? 'bg-coral/10 text-coral' 
                  : 'text-chocolate hover:bg-cream hover:text-coral'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-coral text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-coral/20 hover:bg-orange-600 transition-all flex items-center gap-2">
              <ShoppingBag size={18} /> Order Now
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-chocolate hover:text-coral focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-cream">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-base font-semibold ${
                  location.pathname === link.path 
                  ? 'bg-coral/10 text-coral' 
                  : 'text-chocolate hover:bg-cream'
                }`}
              >
                {link.icon} {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <button className="w-full bg-coral text-white py-3 rounded-xl font-bold shadow-lg flex justify-center items-center gap-2">
                <ShoppingBag size={18} /> Order Online
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-chocolate text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-montserrat flex items-center gap-2">
              <Coffee className="text-coral" /> Waffee Street
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Sharjah's favorite destination for artisanal Belgian waffles and organic specialty coffee. Experience the dream.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-coral/20 flex items-center justify-center hover:bg-coral transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-coral/20 flex items-center justify-center hover:bg-coral transition-colors">
                <Send size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 font-montserrat">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/menu" className="hover:text-coral transition-colors">Interactive Menu</Link></li>
              <li><Link to="/book" className="hover:text-coral transition-colors">Reservations</Link></li>
              <li><Link to="/locations" className="hover:text-coral transition-colors">Our Branches</Link></li>
              <li><Link to="/about" className="hover:text-coral transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-montserrat">Locations</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <span className="block text-white font-semibold">Al Majaz, Sharjah</span>
                <span className="text-sm">Corniche Street Waterfront</span>
              </li>
              <li>
                <span className="block text-white font-semibold">Nad Al Hamar, Dubai</span>
                <span className="text-sm">Nad Al Hamar Avenues</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-montserrat">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Get sweet deals and news!</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-coral"
              />
              <button className="bg-coral p-2 rounded-lg hover:bg-orange-600">
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Waffee Street. All rights reserved. Designed for Foodies.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
