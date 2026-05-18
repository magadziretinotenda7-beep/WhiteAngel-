import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, CheckCircle2, Calendar, ShieldCheck, ChevronRight, Share2 } from 'lucide-react';
import { useCheckout } from '../context/CheckoutContext';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.slug === slug);
  const { openCheckout } = useCheckout();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: service?.title || 'NYAMA BATTLE',
        text: service?.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${service?.title}: ${service?.description} - ${window.location.href}`);
      alert('Link copied to clipboard!');
    }
  };

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="text-center">
          <h2 className="text-4xl font-sans font-medium mb-4">Service not found</h2>
          <p className="text-gray-500 mb-8">The service you're looking for doesn't exist or has been moved.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Battle</span>
            </button>
            <div className="flex items-center gap-8">
                <button 
                  onClick={handleShare}
                  className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-600 transition-colors"
                >
                  <Share2 size={18} />
                  <span className="hidden sm:inline">Share Service</span>
                </button>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-xs">NB</span>
                    </div>
                    <span className="hidden sm:block font-sans font-bold text-lg tracking-tighter text-gray-900">NYAMA <span className="text-red-600">BATTLE</span></span>
                </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                <span>{service.category}</span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {service.duration}
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-sans font-medium tracking-tight text-gray-900 mb-6 leading-[1.1]">
                {service.title}
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-10">
                {service.description}
              </p>
              
              <div className="flex flex-wrap gap-8 items-center border-t border-gray-100 pt-8">
                <div>
                    <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Pricing</div>
                    <div className="text-3xl font-sans font-medium text-gray-900">${service.price}</div>
                </div>
                <div>
                    <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Estimated Time</div>
                    <div className="text-xl font-sans font-medium text-gray-900">{service.duration}</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] sm:aspect-video lg:aspect-square rounded-[40px] overflow-hidden bg-gray-100 shadow-2xl"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Details & Booking Section */}
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-sans font-medium text-gray-900 mb-8 border-b border-gray-100 pb-4">
                Service <span className="italic font-serif">Overview</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-12 whitespace-pre-line">
                {service.longDescription}
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex gap-4 p-6 rounded-3xl bg-gray-50 border border-gray-100 italic font-serif">
                    <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                    <span className="text-gray-700 leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-32 h-fit">
              <div className="p-8 rounded-[40px] bg-black text-white shadow-2xl relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                
                <h3 className="text-2xl font-sans font-medium mb-6">Book your <span className="italic font-serif text-gray-400">Experience</span></h3>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-center gap-4 text-sm text-gray-300">
                    <ShieldCheck size={20} className="text-white" />
                    <span>Satisfaction Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-300">
                    <Calendar size={20} className="text-white" />
                    <span>Flexible Scheduling Available</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => service && openCheckout(service)}
                    className="w-full py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group"
                  >
                    Schedule Now
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full py-4 border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-colors">
                    Request a Quote
                  </button>
                </div>

                <p className="text-center text-[10px] text-gray-500 mt-6 tracking-widest uppercase font-mono">
                  Secure Checkout Guaranteed
                </p>
              </div>

              <div className="mt-8 p-6 rounded-3xl border border-gray-100 text-center">
                <p className="text-sm text-gray-500 mb-1 italic">Need more information?</p>
                <a href="mailto:concierge@urbanexplorer.com" className="text-sm font-bold border-b border-black hover:text-gray-600 hover:border-gray-600 transition-colors">
                    Talk to our concierge
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Newsletter simple placeholder */}
      <section className="bg-gray-50 py-20 px-4 border-t border-gray-100">
          <div className="max-w-7xl mx-auto text-center">
              <h3 className="text-3xl font-sans font-medium mb-4">Stay <span className="italic font-serif">Curious</span>.</h3>
              <p className="text-gray-500 mb-8 max-w-lg mx-auto">Get exclusive updates on new artisanal services and local products curated for the urban explorer.</p>
              <div className="flex max-w-md mx-auto gap-2">
                  <input type="email" placeholder="Email address" className="flex-1 px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-black transition-colors" />
                  <button className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors">Join</button>
              </div>
          </div>
      </section>
    </div>
  );
}
