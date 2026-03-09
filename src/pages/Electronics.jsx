import React, { useState, useEffect } from 'react';
import { fetchProductsByCategory } from '../api/products';
import ProductCard from '../components/ProductCard';
import { LayoutGrid } from 'lucide-react';

const Electronics = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await fetchProductsByCategory('electronics');
      setProducts(data);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-2 mb-10">
        <LayoutGrid className="text-beige-500" size={24} />
        <h2 className="text-3xl font-semibold text-beige-950 tracking-tight">Essential Electronics</h2>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-beige-50 animate-pulse rounded-xl h-96"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Electronics;
