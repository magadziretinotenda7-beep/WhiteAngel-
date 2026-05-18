import { ShoppingBag, Laptop, MapPin, Menu, X, PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import UploadModal from './UploadModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const navLinks = [
    { name: 'Products', href: '#products', icon: ShoppingBag },
    { name: 'Services', href: '#services', icon: Laptop },
    { name: 'Location', href: '#location', icon: MapPin },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-xs">NB</span>
              </div>
              <span className="font-sans font-bold text-xl tracking-tighter text-gray-900">NYAMA <span className="text-red-600">BATTLE</span></span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors"
                  id={`nav-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => setIsUploadOpen(true)}
                className="flex items-center gap-2 px-5 py-2 bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg shadow-black/5 group"
              >
                <PlusCircle size={14} className="group-hover:rotate-90 transition-transform duration-300" />
                Start Selling
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setIsUploadOpen(true)}
                className="p-2 text-gray-900 hover:text-red-600"
              >
                <PlusCircle size={24} />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-600 hover:text-black"
                aria-label="Toggle menu"
                id="mobile-menu-button"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-lg font-medium text-gray-900"
                  >
                    <link.icon size={20} className="text-gray-400" />
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </>
  );
}
