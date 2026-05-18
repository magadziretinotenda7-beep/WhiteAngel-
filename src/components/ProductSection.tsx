import { PRODUCTS, Product } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Share2 } from 'lucide-react';
import React from 'react';
import { useCheckout } from '../context/CheckoutContext';

function ProductCard({ product }: { product: Product }) {
  const { openCheckout } = useCheckout();
  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: product.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${product.title}: ${product.description} - ${window.location.href}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
      id={`product-card-${product.id}`}
    >
      <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100 mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-1 items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-bold text-gray-900 shadow-sm">
          <span>★</span>
          <span>{product.rating}</span>
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button 
            onClick={handleShare}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-50"
            title="Share"
          >
            <Share2 size={16} className="text-gray-600" />
          </button>
          <button 
            onClick={() => openCheckout(product)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:bg-red-50 text-gray-900 hover:text-red-600 border border-transparent hover:border-red-100"
            title="Buy Now"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-sans font-medium text-gray-900">{product.title}</h3>
          <span className="font-mono text-sm text-gray-500">${product.price}</span>
        </div>
        <p className="text-xs text-gray-400 uppercase tracking-widest">{product.category}</p>
      </div>
    </motion.div>
  );
}

export default function ProductSection() {
  const [category, setCategory] = React.useState('All');
  const [sortBy, setSortBy] = React.useState('featured');

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = React.useMemo(() => {
    let result = category === 'All' 
      ? [...PRODUCTS] 
      : PRODUCTS.filter(p => p.category === category);

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [category, sortBy]);

  return (
    <section className="py-24 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl sm:text-5xl font-sans font-medium tracking-tight text-gray-900 mb-6">
              Curated <span className="italic font-serif">Essentials</span>.
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    category === cat 
                      ? 'bg-black text-white shadow-lg' 
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4 border-b border-gray-100 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort By</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm font-medium bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-400 font-serif italic text-xl">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
