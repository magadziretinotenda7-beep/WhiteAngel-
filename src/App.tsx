import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import ServiceSection from './components/ServiceSection';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import ServiceDetailPage from './components/ServiceDetailPage';
import { CheckoutProvider } from './context/CheckoutContext';

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductSection />
        <ServiceSection />
        <MapSection />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <CheckoutProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
          </Routes>
        </div>
      </Router>
    </CheckoutProvider>
  );
}
