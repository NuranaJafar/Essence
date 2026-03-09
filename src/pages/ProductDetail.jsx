import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById } from '../api/products';
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await fetchProductById(id);
      setProduct(data);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row gap-12 animate-pulse">
          <div className="w-full md:w-1/2 aspect-square bg-beige-50 rounded-2xl"></div>
          <div className="w-full md:w-1/2 space-y-6">
            <div className="h-4 bg-beige-50 w-24 rounded"></div>
            <div className="h-10 bg-beige-50 w-full rounded"></div>
            <div className="h-6 bg-beige-50 w-32 rounded"></div>
            <div className="h-32 bg-beige-50 w-full rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-semibold text-beige-900">Product not found</h2>
        <Link to="/" className="text-beige-600 hover:text-beige-800 mt-4 inline-block">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <Link 
        to={product.category === 'electronics' ? '/electronics' : product.category === 'jewelery' ? '/jewelry' : '/'} 
        className="inline-flex items-center gap-2 text-beige-600 hover:text-beige-900 transition-colors mb-8 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Collection
      </Link>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <div className="bg-white border border-beige-200 rounded-3xl p-12 aspect-square flex items-center justify-center overflow-hidden shadow-sm">
            <img 
              src={product.image} 
              alt={product.title} 
              className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 flex flex-col">
          <div className="mb-8">
            <p className="text-sm font-semibold text-beige-500 uppercase tracking-widest mb-3">{product.category}</p>
            <h1 className="text-3xl md:text-4xl font-semibold text-beige-950 leading-tight mb-4">{product.title}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={18} fill="currentColor" />
                <span className="font-medium text-beige-900">{product.rating?.rate}</span>
              </div>
              <span className="text-beige-400">|</span>
              <span className="text-beige-500 text-sm">{product.rating?.count} reviews</span>
            </div>

            <p className="text-3xl font-bold text-beige-900 mb-8">${product.price}</p>
            
            <div className="prose prose-beige max-w-none">
              <p className="text-beige-600 leading-relaxed font-light text-lg">
                {product.description}
              </p>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            <button className="w-full bg-beige-950 text-white py-5 rounded-2xl font-semibold hover:bg-beige-700 transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98]">
              <ShoppingCart size={20} /> Add to Collection
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-8 border-t border-beige-200">
            <div className="flex items-start gap-3">
              <div className="bg-beige-50 p-2 rounded-lg text-beige-600">
                <Truck size={20} />
              </div>
              <div>
                <h4 className="text-beige-900 font-medium text-sm">Free Delivery</h4>
                <p className="text-beige-500 text-xs">On all orders over $150</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-beige-50 p-2 rounded-lg text-beige-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-beige-900 font-medium text-sm">Secure Payment</h4>
                <p className="text-beige-500 text-xs">100% secure checkouts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
