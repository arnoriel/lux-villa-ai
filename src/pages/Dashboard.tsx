import { useEffect, useState } from 'react';
import type { Reservation } from '../types';
import { Trash2, Calendar, User, Home, Wallet, Tag } from 'lucide-react';

export default function Dashboard() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  // Fungsi untuk mengkalkulasi status secara dinamis
  const calculateStatus = (res: Reservation): Reservation['status'] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset waktu ke jam 12 malam agar akurat per hari
    
    const checkIn = new Date(res.date);
    checkIn.setHours(0, 0, 0, 0);
    
    const checkOut = new Date(res.date);
    checkOut.setDate(checkOut.getDate() + res.nights);
    checkOut.setHours(0, 0, 0, 0);

    if (today < checkIn) return 'Booked';
    if (today >= checkIn && today <= checkOut) return 'Active';
    if (today > checkOut) return 'Done';
    return res.status;
  };

  useEffect(() => {
    const data = localStorage.getItem('reservations');
    if (data) {
      const rawData = JSON.parse(data);
      // Setiap kali dashboard dibuka, update status berdasarkan tanggal hari ini
      const updatedData = rawData.map((res: Reservation) => ({
        ...res,
        status: calculateStatus(res)
      }));
      setReservations(updatedData.reverse()); // Tampilkan yang terbaru di atas
    }
  }, []);

  const clearData = () => {
    if(confirm("Apakah Anda yakin ingin menghapus semua data reservasi?")) {
      localStorage.removeItem('reservations');
      setReservations([]);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase ring-1 ring-blue-700/20">Active</span>;
      case 'Done':
        return <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-black uppercase ring-1 ring-gray-500/20">Done</span>;
      case 'Booked':
        return <span className="bg-gold-100 text-gold-700 px-3 py-1 rounded-full text-[10px] font-black uppercase ring-1 ring-gold-700/20">Booked</span>;
      default:
        return <span className="bg-gray-100 text-gray-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{status}</span>;
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="font-serif text-4xl font-bold text-dark-900">Admin Console</h1>
          <p className="text-gray-500 mt-1">Real-time property reservation management</p>
        </div>
        <button 
          onClick={clearData} 
          className="px-6 py-2 border border-red-200 text-red-500 hover:bg-red-50 rounded-full transition flex items-center gap-2 text-sm font-bold"
        >
          <Trash2 size={16} /> Purge All Data
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-gold-100 text-gold-600 rounded-xl flex items-center justify-center mb-4"><Tag size={20}/></div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Total Bookings</p>
          <h3 className="text-3xl font-black text-dark-900 mt-1">{reservations.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4"><User size={20}/></div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Active Guests</p>
          <h3 className="text-3xl font-black text-blue-600 mt-1">{reservations.filter(r => r.status === 'Active').length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4"><Wallet size={20}/></div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Revenue</p>
          <h3 className="text-3xl font-black text-dark-900 mt-1">${reservations.reduce((sum, r) => sum + r.totalPrice, 0)}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4"><Calendar size={20}/></div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Upcoming</p>
          <h3 className="text-3xl font-black text-purple-600 mt-1">{reservations.filter(r => r.status === 'Booked').length}</h3>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-dark-900 text-white">
              <tr>
                <th className="p-6 text-xs font-bold uppercase tracking-widest opacity-70">Reference</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest opacity-70">Guest Details</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest opacity-70">Property</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest opacity-70">Duration</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest opacity-70">Status</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest opacity-70 text-right">Total Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reservations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-20 text-center text-gray-400 italic">
                    <div className="flex flex-col items-center gap-4">
                      <Home size={48} className="opacity-20" />
                      No reservations have been recorded through the AI Concierge yet.
                    </div>
                  </td>
                </tr>
              ) : (
                reservations.map((res) => (
                  <tr key={res.id} className="hover:bg-gray-50/80 transition group">
                    <td className="p-6">
                      <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 group-hover:bg-gold-500 group-hover:text-white transition">
                        {res.id}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-dark-900 text-white flex items-center justify-center text-[10px] font-bold">
                          {res.customerName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-dark-900">{res.customerName}</p>
                          <p className="text-[10px] text-gray-400">{new Date(res.createdAt).toLocaleString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <p className="font-medium text-dark-800 flex items-center gap-2">
                        <Home size={14} className="text-gold-500" /> {res.propertyName}
                      </p>
                    </td>
                    <td className="p-6">
                      <div className="text-sm">
                        <p className="font-bold text-dark-900">{res.nights} Nights</p>
                        <p className="text-gray-400 text-xs">Starts {new Date(res.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      {getStatusBadge(res.status)}
                    </td>
                    <td className="p-6 text-right font-black text-dark-900 text-lg">
                      ${res.totalPrice.toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}