import { Link } from 'react-router-dom';
import { villas } from '../data';

export default function Home() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-50"
            alt="Luxury Villa" 
          />
        </div>
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">Experience Ultimate Luxury</h1>
          <p className="text-xl md:text-2xl font-light mb-8 text-gray-200">Discover handpicked villas for your perfect getaway.</p>
          <Link to="/properties" className="px-8 py-3 bg-gold-500 hover:bg-gold-600 text-white font-bold rounded-full transition transform hover:scale-105">
            Explore Villas
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-dark-900 font-bold mb-4">Featured Collections</h2>
          <p className="text-gray-500">Curated specifically for your comfort</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {villas.slice(0, 3).map((villa) => (
            <div key={villa.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={villa.image} 
                  alt={villa.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold">
                  ${villa.price}/night
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-dark-900 mb-2">{villa.name}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{villa.description}</p>
                <Link to="/properties" className="text-gold-600 font-semibold hover:underline">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}