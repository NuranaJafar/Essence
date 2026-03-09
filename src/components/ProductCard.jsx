import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border border-beige-200 rounded-xl overflow-hidden group hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="block aspect-[4/5] bg-beige-50 flex items-center justify-center p-8 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-beige-950/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <Eye size={20} className="text-beige-900" />
            </div>
        </div>
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-xs font-semibold text-beige-500 uppercase tracking-widest mb-2">{product.category}</p>
        <Link to={`/product/${product.id}`} className="hover:text-beige-600 transition-colors">
            <h3 className="text-beige-900 font-medium text-lg leading-tight line-clamp-2 mb-4 h-10">{product.title}</h3>
        </Link>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-beige-800">${product.price}</span>
          <button className="bg-beige-950 text-white p-2 rounded-full hover:bg-beige-700 transition-colors shadow-sm">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
