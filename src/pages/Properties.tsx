import { villas } from '../data';
import { Users, CheckCircle } from 'lucide-react';

export default function Properties() {
  return (
    <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto pb-20">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold text-dark-900">Our Exclusive Villas</h1>
        <p className="text-gray-500 mt-2">Choose your sanctuary</p>
      </div>

      <div className="space-y-12">
        {villas.map((villa, index) => (
          <div key={villa.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300`}>
            <div className="md:w-1/2 h-72 md:h-auto overflow-hidden rounded-2xl relative">
               <img src={villa.image} alt={villa.name} className="w-full h-full object-cover hover:scale-105 transition duration-700" />
            </div>
            <div className="md:w-1/2 flex flex-col justify-center">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-dark-900">{villa.name}</h2>
                  <p className="text-gold-600 font-medium">{villa.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-dark-900">${villa.price}</p>
                  <p className="text-xs text-gray-400">/ night</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">{villa.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-2 text-gray-500"><Users size={18}/> {villa.capacity} Guests</div>
                {villa.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-gray-500"><CheckCircle size={18} className="text-gold-500"/> {f}</div>
                ))}
              </div>

              <button className="self-start px-8 py-3 bg-dark-900 text-white rounded-xl hover:bg-gold-600 transition shadow-lg shadow-gold-500/20">
                Book via Chat
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}