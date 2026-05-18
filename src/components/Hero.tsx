import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              The Grilling Season is here
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-sans font-medium tracking-tighter text-gray-900 leading-[0.9] mb-8">
              Fuel the <br /> 
              <span className="italic font-serif text-red-600">Battle</span> <br />
              Master the Grill.
            </h1>
            <p className="text-xl text-gray-500 max-w-lg mb-10 leading-relaxed">
              We provide the highest quality meats, specialized equipment, and elite BBQ catering services. Join the ultimate culinary battle and elevate your grill game.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="px-8 py-4 bg-black text-white rounded-full font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors"
                id="hero-cta-primary"
              >
                Browse Products
                <ArrowRight size={18} />
              </a>
              <a
                href="#location"
                className="px-8 py-4 border border-gray-200 text-gray-900 rounded-full font-medium hover:bg-gray-50 transition-colors"
                id="hero-cta-secondary"
              >
                Find Store
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-gray-100 shadow-2xl">
              <img
                src="https://picsum.photos/seed/urban/1200/1500"
                alt="Urban Lifestyle"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Minimal floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Artisan Quality</div>
                  <div className="text-xs text-gray-500">Every item verified</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -z-0 hidden lg:block" />
    </section>
  );
}
