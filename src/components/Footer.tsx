export default function Footer() {
  return (
    <footer className="bg-aura-black border-t border-aura-neon/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading text-lg tracking-widest text-neon mb-4">AURA</h3>
            <p className="text-sm text-gray-500">Premium audio technology for the modern listener.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Products</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-aura-neon transition-colors">Over-Ear</a></li>
              <li><a href="#" className="hover:text-aura-neon transition-colors">In-Ear</a></li>
              <li><a href="#" className="hover:text-aura-neon transition-colors">Wireless</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-aura-neon transition-colors">About</a></li>
              <li><a href="#" className="hover:text-aura-neon transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-aura-neon transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-aura-neon transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-aura-neon transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-aura-neon transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © 2025 AURA Sound. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
