import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product, Service } from '../constants';
import CheckoutModal from '../components/CheckoutModal';

interface CheckoutContextType {
  openCheckout: (item: Product | Service) => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Product | Service | null>(null);

  const openCheckout = (item: Product | Service) => {
    setSelectedItem(item);
    setIsOpen(true);
  };

  const closeCheckout = () => {
    setIsOpen(false);
    // Don't null immediately to avoid flicker during close animation
  };

  return (
    <CheckoutContext.Provider value={{ openCheckout }}>
      {children}
      <CheckoutModal 
        isOpen={isOpen} 
        onClose={closeCheckout} 
        item={selectedItem} 
      />
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}
