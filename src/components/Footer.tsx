export default function Footer() {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">NB</span>
              </div>
              <span className="font-sans font-bold text-xl tracking-tighter uppercase whitespace-nowrap">NYAMA <span className="text-red-600">BATTLE</span></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8">
              Fueling the fire for grill masters and meat enthusiasts. From premium cuts to elite catering, we are the pulse of the BBQ world.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Twitter', 'Pinterest'].map((social) => (
                <a key={social} href="#" className="text-sm font-medium hover:text-gray-400 transition-colors uppercase tracking-widest">{social}</a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#hero" className="hover:text-white transition-colors">Start Discovery</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Curated Products</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Expert Services</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Store Location</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>General: hello@urbanexplorer.com</li>
              <li>Services: concierge@urbanexplorer.com</li>
              <li>Phone: +1 (555) URBAN-EXP</li>
              <li>Support: 24/7 Virtual Assistant</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 uppercase tracking-widest font-mono">
          <p>© 2026 Urban Explorer. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
