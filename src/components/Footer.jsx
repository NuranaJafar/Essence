import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-beige-100 border-t border-beige-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-beige-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Essence. All rights reserved.</p>
        <p className="mt-2 text-beige-400">Simple, elegant, and timeless designs.</p>
      </div>
    </footer>
  );
};

export default Footer;
