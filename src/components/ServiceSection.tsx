import { SERVICES, Service } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Clock, Share2 } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function ServiceCard({ service }: { service: Service }) {
  const navigate = useNavigate();
  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: service.title,
        text: service.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${service.title}: ${service.description} - ${window.location.href}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col md:flex-row gap-8 py-10 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors px-4 rounded-3xl cursor-pointer"
      id={`service-card-${service.id}`}
      onClick={() => navigate(`/services/${service.slug}`)}
    >
      <div className="w-full md:w-1/3 aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
          <span>{service.category}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {service.duration}
          </span>
        </div>
        <div className="flex justify-between items-start">
          <h3 className="text-3xl font-sans font-medium text-gray-900 mb-3">{service.title}</h3>
          <button 
            onClick={handleShare}
            className="md:hidden p-2 text-gray-400 hover:text-black transition-colors"
            title="Share"
          >
            <Share2 size={18} />
          </button>
        </div>
        <p className="text-gray-500 max-w-md line-clamp-2">
          {service.description}
        </p>
      </div>
      <div className="hidden md:flex items-center justify-center p-4 gap-4">
        <button 
          onClick={handleShare}
          className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-all duration-300"
          title="Share"
        >
          <Share2 size={20} className="text-gray-600" />
        </button>
        <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:border-black group-hover:text-white transition-all duration-300">
          <ArrowUpRight size={24} />
        </div>
      </div>
    </motion.div>
  );
}

export default function ServiceSection() {
  const [category, setCategory] = React.useState('All');
  const [duration, setDuration] = React.useState('All');

  const categories = ['All', ...new Set(SERVICES.map(s => s.category))];
  const durations = ['All', ...new Set(SERVICES.map(s => s.duration))];

  const filteredServices = React.useMemo(() => {
    return SERVICES.filter(service => {
      const categoryMatch = category === 'All' || service.category === category;
      const durationMatch = duration === 'All' || service.duration === duration;
      return categoryMatch && durationMatch;
    });
  }, [category, duration]);

  return (
    <section className="py-24 bg-[#FAFAFA]" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl sm:text-5xl font-sans font-medium tracking-tight text-gray-900 mb-6">
              Artisanal <span className="italic font-serif text-gray-400">Expertise</span>.
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    category === cat 
                      ? 'bg-black text-white shadow-lg' 
                      : 'bg-white border border-gray-100 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 items-center border-t border-gray-100 lg:border-0 pt-6 lg:pt-0 w-full lg:w-auto">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Duration</span>
              <select 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="text-sm font-medium bg-transparent border-b border-gray-200 pb-1 focus:outline-none focus:border-red-600 transition-colors cursor-pointer"
              >
                {durations.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <motion.div 
          layout
          className="flex flex-col gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div 
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredServices.length === 0 && (
          <div className="py-32 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6">
               <Clock className="text-gray-300" size={32} />
            </div>
            <p className="text-gray-400 font-serif italic text-xl">No services match your current filters.</p>
            <button 
              onClick={() => { setCategory('All'); setDuration('All'); }}
              className="mt-6 text-sm font-bold text-red-600 hover:text-red-700 transition-colors uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
