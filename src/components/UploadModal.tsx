import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Check, AlertCircle, ShoppingBag, Laptop } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UploadModal({ isOpen, onClose }: UploadModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: 'product',
    title: '',
    category: '',
    price: '',
    description: '',
    image: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        // Reset state after closing
        setTimeout(() => {
          setIsSuccess(false);
          setStep(1);
          setFormData({ type: 'product', title: '', category: '', price: '', description: '', image: null });
        }, 300);
      }, 2000);
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, image: e.target.files[0] });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-[40px] shadow-2xl z-[101] overflow-hidden"
          >
            <div className="absolute top-6 right-6 z-10">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-10">
              {isSuccess ? (
                <div className="py-20 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Check size={40} />
                  </motion.div>
                  <h3 className="text-3xl font-sans font-medium mb-2">Item Submitted!</h3>
                  <p className="text-gray-500">Our moderators will review your listing shortly.</p>
                </div>
              ) : (
                <>
                  <div className="mb-10 text-center">
                    <h2 className="text-4xl font-sans font-medium tracking-tight mb-2">
                       List Your <span className="italic font-serif text-red-600">Battle Item</span>
                    </h2>
                    <p className="text-gray-500 text-sm">Join the marketplace and share your expertise.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'product' })}
                        className={`p-4 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${
                          formData.type === 'product'
                            ? 'border-red-600 bg-red-50 text-red-600'
                            : 'border-gray-100 bg-gray-50 text-gray-400 grayscale hover:grayscale-0'
                        }`}
                      >
                        <ShoppingBag size={24} />
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-900">Premium Product</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'service' })}
                        className={`p-4 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${
                          formData.type === 'service'
                            ? 'border-red-600 bg-red-50 text-red-600'
                            : 'border-gray-100 bg-gray-50 text-gray-400 grayscale hover:grayscale-0'
                        }`}
                      >
                        <Laptop size={24} />
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-900">Pitmaster Service</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Title</label>
                        <input
                          required
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="e.g. Wagyu Brisket"
                          className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Category</label>
                        <input
                          required
                          type="text"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          placeholder="e.g. Meat"
                          className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Description</label>
                      <textarea
                        required
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe your item or service..."
                        className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50 resize-none"
                      />
                    </div>

                    <div className="flex gap-4 items-center">
                      <div className="flex-1 space-y-2">
                         <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Price / Rate ($)</label>
                         <input
                          required
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          placeholder="99"
                          className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-red-600 transition-colors bg-gray-50/50"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-4">Featured Image</label>
                        <div className="relative group">
                          <input
                            type="file"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            accept="image/*"
                          />
                          <div className={`p-4 rounded-3xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
                             formData.image ? 'border-green-300 bg-green-50 text-green-600' : 'border-gray-200 bg-gray-50 text-gray-400 group-hover:border-red-300'
                          }`}>
                            {formData.image ? <Check size={18} /> : <Upload size={18} />}
                            <span className="text-xs font-bold uppercase tracking-widest truncate max-w-[120px]">
                              {formData.image ? formData.image.name : 'Upload'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      disabled={isSubmitting}
                      className="w-full py-5 bg-black text-white rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 disabled:bg-gray-400 transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-3 mt-4"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Submit Listing'
                      )}
                    </button>

                    <div className="flex items-center gap-2 justify-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-4">
                      <AlertCircle size={14} />
                      Items undergo review before visibility
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
