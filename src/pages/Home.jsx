import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem-6rem)]">
      <section className="relative flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="absolute inset-0 bg-beige-50 -z-10 bg-[radial-gradient(circle_at_center,_white_0%,_transparent_100%)] opacity-50"></div>
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl md:text-7xl font-light text-beige-950 tracking-tight leading-tight mb-6">
            Refined Living, <br />
            <span className="font-semibold italic">Simply Expressed</span>
          </h1>
          <p className="text-beige-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            We curate everyday essentials that balance function with an aesthetic of quiet luxury. 
            No clutter, just quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/electronics" 
              className="bg-beige-900 text-white px-8 py-4 rounded-full font-medium hover:bg-beige-700 transition-all flex items-center justify-center gap-2"
            >
              Shop Curated Tech <ArrowRight size={20} />
            </Link>
            <Link 
              to="/jewelry" 
              className="border-2 border-beige-300 text-beige-800 px-8 py-4 rounded-full font-medium hover:bg-beige-100 transition-all"
            >
              Browse Jewels
            </Link>
          </div>
        </div>
      </section>
      
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div>
            <h3 className="text-beige-900 font-semibold text-lg mb-2">Conscious Quality</h3>
            <p className="text-beige-500 font-light">Materials sourced for longevity and minimal impact.</p>
          </div>
          <div>
            <h3 className="text-beige-900 font-semibold text-lg mb-2">Timeless Style</h3>
            <p className="text-beige-500 font-light">Classic designs that transcend seasonal trends.</p>
          </div>
          <div>
            <h3 className="text-beige-900 font-semibold text-lg mb-2">Express Shipping</h3>
            <p className="text-beige-500 font-light">Carefully packaged and delivered to your door.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
