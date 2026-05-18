import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Smartphone, Check, ShieldCheck, AlertCircle, Phone } from 'lucide-react';
import { Product, Service } from '../constants';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: Product | Service | null;
}

export default function CheckoutModal({ isOpen, onClose, item }: CheckoutModalProps) {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'ecocash' | 'card'>('ecocash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!item) return null;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate EcoCash / Card processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        // Reset after animations
        setTimeout(() => {
          setIsSuccess(false);
          setStep(1);
          setPhoneNumber('');
        }, 300);
      }, 2500);
    }, 2000);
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-[40px] shadow-2xl z-[151] overflow-hidden"
          >
            <div className="absolute top-6 right-6 z-10">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                id="close-checkout"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              {isSuccess ? (
                <div className="py-20 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Check size={40} />
                  </motion.div>
                  <h3 className="text-3xl font-sans font-medium mb-2">Payment Successful</h3>
                  <p className="text-gray-500">
                    {paymentMethod === 'ecocash' 
                      ? 'Transaction confirmed via EcoCash.' 
                      : 'Your card has been charged successfully.'}
                  </p>
                  <p className="text-xs text-gray-400 mt-8 font-mono uppercase tracking-widest">Receipt sent to your phone</p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="text-3xl font-sans font-medium tracking-tight mb-2">
                       Checkout <span className="italic font-serif text-red-600">Details</span>
                    </h2>
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-3xl mt-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-200 shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{item.title}</div>
                        <div className="text-sm text-gray-500 font-mono">${item.price}</div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handlePayment} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Payment Method</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('ecocash')}
                          className={`p-4 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${
                            paymentMethod === 'ecocash'
                              ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md'
                              : 'border-gray-100 bg-gray-50 text-gray-400'
                          }`}
                        >
                          <Smartphone size={24} />
                          <span className="text-[10px] font-black uppercase tracking-tighter">EcoCash Prompt</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('card')}
                          className={`p-4 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${
                            paymentMethod === 'card'
                              ? 'border-gray-900 bg-gray-900 text-white shadow-md'
                              : 'border-gray-100 bg-gray-50 text-gray-400'
                          }`}
                        >
                          <CreditCard size={24} />
                          <span className="text-[10px] font-black uppercase tracking-tighter">Debit / Credit</span>
                        </button>
                      </div>
                    </div>

                    {paymentMethod === 'ecocash' ? (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                        <div className="bg-blue-50 border border-blue-100 p-4 rounded-3xl">
                          <p className="text-xs text-blue-800 leading-relaxed">
                            A payment prompt will be sent to your phone. Please enter your EcoCash PIN when requested on your device.
                          </p>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">EcoCash Phone Number</label>
                          <div className="relative">
                            <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                              required
                              type="tel"
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value)}
                              placeholder="077x xxx xxx"
                              className="w-full pl-14 pr-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-blue-600 transition-colors bg-gray-50/50"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                         <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Card Information</label>
                          <input
                            required
                            type="text"
                            placeholder="xxxx xxxx xxxx xxxx"
                            className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-black transition-colors bg-gray-50/50"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            required
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-black transition-colors bg-gray-50/50"
                          />
                          <input
                            required
                            type="text"
                            placeholder="CVC"
                            className="w-full px-6 py-4 rounded-3xl border border-gray-100 focus:outline-none focus:border-black transition-colors bg-gray-50/50"
                          />
                        </div>
                      </motion.div>
                    )}

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isProcessing}
                        className={`w-full py-5 rounded-full font-bold uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-3 ${
                          paymentMethod === 'ecocash' 
                            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20' 
                            : 'bg-black text-white hover:bg-gray-800 shadow-black/20'
                        }`}
                      >
                        {isProcessing ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            {paymentMethod === 'ecocash' ? 'Sending Prompt...' : 'Charging Card...'}
                          </>
                        ) : (
                          <>
                            Pay ${item.price} Now
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 justify-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                       <ShieldCheck size={14} className="text-green-500" />
                       SSL Secure 256-bit Encryption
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
