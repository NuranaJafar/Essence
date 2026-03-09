import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Home, Phone, Zap, Gem } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-beige-200 border-b border-beige-300 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-beige-700" size={24} />
            <span className="font-bold text-xl text-beige-900 tracking-tight">Essence</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-beige-800 hover:text-beige-600 font-medium transition-colors flex items-center gap-1">
              <Home size={18} /> Home
            </Link>
            <Link to="/electronics" className="text-beige-800 hover:text-beige-600 font-medium transition-colors flex items-center gap-1">
              <Zap size={18} /> Electronics
            </Link>
            <Link to="/jewelry" className="text-beige-800 hover:text-beige-600 font-medium transition-colors flex items-center gap-1">
              <Gem size={18} /> Jewelry
            </Link>
            <Link to="/contact" className="text-beige-800 hover:text-beige-600 font-medium transition-colors flex items-center gap-1">
              <Phone size={18} /> Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
