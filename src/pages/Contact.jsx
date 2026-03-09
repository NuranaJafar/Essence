import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-semibold text-beige-950 mb-4">Let's Connect</h2>
          <p className="text-beige-600 font-light text-lg">
            Have a question or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col items-center p-8 bg-white border border-beige-200 rounded-2xl text-center">
            <Mail className="text-beige-500 mb-4" size={32} />
            <h3 className="text-beige-900 font-medium mb-1">Email Us</h3>
            <p className="text-beige-500 text-sm">hello@essence-shop.com</p>
          </div>
          <div className="flex flex-col items-center p-8 bg-white border border-beige-200 rounded-2xl text-center">
            <MapPin className="text-beige-500 mb-4" size={32} />
            <h3 className="text-beige-900 font-medium mb-1">Visit Us</h3>
            <p className="text-beige-500 text-sm">123 Minimal Ave, Design District</p>
          </div>
        </div>

        <form className="bg-beige-50 p-8 md:p-12 rounded-3xl border border-beige-200 shadow-sm">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-beige-700 text-sm font-medium mb-2 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-white border border-beige-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-beige-400 text-beige-900 placeholder-beige-300 transition-all" 
                placeholder="How should we call you?"
              />
            </div>
            <div>
              <label className="block text-beige-700 text-sm font-medium mb-2 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-white border border-beige-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-beige-400 text-beige-900 placeholder-beige-300 transition-all" 
                placeholder="Where can we reply?"
              />
            </div>
            <div>
              <label className="block text-beige-700 text-sm font-medium mb-2 uppercase tracking-wider">Message</label>
              <textarea 
                rows="4" 
                className="w-full bg-white border border-beige-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-beige-400 text-beige-900 placeholder-beige-300 transition-all resize-none" 
                placeholder="What's on your mind?"
              ></textarea>
            </div>
            <button className="bg-beige-950 text-white w-full py-4 rounded-xl font-semibold hover:bg-beige-700 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg active:scale-95">
              Send Message <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
