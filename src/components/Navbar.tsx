import { Link } from 'react-router-dom';
import { Home, Building2, Info } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="font-serif text-2xl font-bold text-dark-900 tracking-tighter">
            Lux<span className="text-gold-500">Villa</span>.
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-600 hover:text-gold-600 transition flex items-center gap-2"><Home size={18}/> Home</Link>
            <Link to="/properties" className="text-gray-600 hover:text-gold-600 transition flex items-center gap-2"><Building2 size={18}/> Villas</Link>
            <Link to="/about" className="text-gray-600 hover:text-gold-600 transition flex items-center gap-2"><Info size={18}/> About</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}