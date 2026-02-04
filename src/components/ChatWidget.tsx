import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, CreditCard, Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { sendMessageToAI } from '../services/ai';
import type { ChatMessage, Reservation } from '../types';
import { villas } from '../data';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showVisaModal, setShowVisaModal] = useState(false);
  const [pendingReservation, setPendingReservation] = useState<Partial<Reservation> | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Halo! Saya Lux, Concierge pribadi Anda. Ada yang bisa saya bantu untuk rencana liburan Anda?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const rawResponse = await sendMessageToAI([...messages, userMsg]);
    
    let finalContent = rawResponse;
    let paymentData: Partial<Reservation> | null = null;
    let isPaymentReady = false;

    const jsonMatch = rawResponse.match(/```json\n([\s\S]*?)\n```/);
    
    if (jsonMatch && jsonMatch[1]) {
      try {
        const parsed = JSON.parse(jsonMatch[1]);
        if (parsed.action === 'finalize_reservation') {
          isPaymentReady = true;
          finalContent = parsed.summary;
          
          const villa = villas.find(v => v.id === parsed.villaId);
          const nightCount = parseInt(parsed.nights) || 1;
          
          paymentData = {
            customerName: parsed.customerName,
            propertyName: villa?.name || "Premium Villa",
            date: parsed.date,
            nights: nightCount,
            totalPrice: (villa?.price || 0) * nightCount,
            status: 'Pending'
          };
        }
      } catch (e) {
        console.error("JSON Parsing Error", e);
      }
    }

    setMessages(prev => [
      ...prev, 
      { 
        role: 'assistant', 
        content: finalContent, 
        isPaymentPrompt: isPaymentReady,
        reservationData: paymentData || undefined
      }
    ]);
    setIsLoading(false);
  };

  const processPayment = () => {
    if (!pendingReservation) return;

    const newReservation: Reservation = {
      id: "RES-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName: pendingReservation.customerName!,
      propertyName: pendingReservation.propertyName!,
      date: pendingReservation.date!,
      nights: pendingReservation.nights!,
      status: 'Booked',
      totalPrice: pendingReservation.totalPrice!,
      createdAt: new Date().toISOString()
    };

    const existingData = localStorage.getItem('reservations');
    const reservations = existingData ? JSON.parse(existingData) : [];
    reservations.push(newReservation);
    localStorage.setItem('reservations', JSON.stringify(reservations));

    setIsSuccess(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `✅ Pembayaran Visa berhasil dikonfirmasi! Terima kasih ${newReservation.customerName}, reservasi Anda di ${newReservation.propertyName} untuk ${newReservation.nights} malam telah aman. Kami akan menunggu kedatangan Anda pada ${newReservation.date}.`
      }]);
      setShowVisaModal(false);
      setIsSuccess(false);
      setPendingReservation(null);
    }, 2000);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-dark-900 text-gold-500 rounded-full shadow-2xl hover:scale-110 transition z-40 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageSquare size={28} />
      </button>

      <AnimatePresence>
        {showVisaModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden"
            >
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex justify-center">
                    <CheckCircle2 size={80} className="text-green-500" />
                  </motion.div>
                  <h3 className="text-2xl font-bold">Payment Success!</h3>
                  <p className="text-gray-500 text-sm">Processing your booking details...</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-dark-900">Visa Checkout</h3>
                      <p className="text-xs text-gray-400 uppercase tracking-widest">Secure encrypted payment</p>
                    </div>
                    <ShieldCheck className="text-green-500" size={32} />
                  </div>

                  <div className="bg-gradient-to-br from-gray-800 to-black p-6 rounded-2xl text-white mb-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                      <CreditCard size={100} />
                    </div>
                    <div className="flex justify-between mb-8 items-start">
                      <div className="w-12 h-8 bg-gold-500/50 rounded-md" />
                      <span className="font-bold italic text-2xl">VISA</span>
                    </div>
                    <input 
                      type="text"
                      readOnly
                      value="4111 2222 3333 4444"
                      className="bg-transparent text-xl tracking-[0.2em] w-full mb-4 outline-none font-mono"
                    />
                    <div className="flex justify-between text-xs opacity-70 uppercase">
                      <span>Card Holder</span>
                      <span>Expires</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span>{pendingReservation?.customerName || 'USER NAME'}</span>
                      <span>12/28</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 border border-gray-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Property</span>
                      <span className="font-bold">{pendingReservation?.propertyName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Stay Duration</span>
                      <span className="font-bold">{pendingReservation?.nights} Nights</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-gold-600 border-t pt-2 mt-2">
                      <span>Total Price</span>
                      <span>${pendingReservation?.totalPrice}</span>
                    </div>
                  </div>

                  <button 
                    onClick={processPayment}
                    className="w-full py-4 bg-dark-900 text-white rounded-xl font-bold hover:bg-gold-600 transition shadow-lg shadow-black/20 flex items-center justify-center gap-2"
                  >
                    Authorize Payment
                  </button>
                  <button 
                    onClick={() => setShowVisaModal(false)}
                    className="w-full mt-4 text-gray-400 text-sm hover:text-red-500 transition"
                  >
                    Cancel Transaction
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-6 right-6 w-96 h-[650px] bg-white rounded-3xl shadow-2xl flex flex-col z-50 overflow-hidden border border-gray-200"
          >
            <div className="bg-dark-900 p-5 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center font-bold text-dark-900">LX</div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-dark-900 rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide">Lux Concierge</h3>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Personal Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-gold-500 transition"><X size={20}/></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4 scrollbar-hide">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-dark-900 text-white rounded-tr-none shadow-md' 
                      : 'bg-white border border-gray-100 text-gray-700 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.isPaymentPrompt && msg.reservationData && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 w-[85%] bg-white border-2 border-gold-500/20 p-5 rounded-2xl shadow-xl"
                    >
                      <div className="flex items-center gap-2 mb-3 text-gold-600 font-bold text-xs uppercase tracking-widest">
                        <CreditCard size={14} />
                        Booking Summary
                      </div>
                      <div className="text-xs space-y-2 text-gray-600 mb-4 bg-gray-50 p-3 rounded-lg">
                        <p className="flex justify-between">Guest: <span className="font-bold text-dark-900">{msg.reservationData.customerName}</span></p>
                        <p className="flex justify-between">Villa: <span className="font-bold text-dark-900">{msg.reservationData.propertyName}</span></p>
                        <p className="flex justify-between">Check-in: <span className="font-bold text-dark-900">{msg.reservationData.date}</span></p>
                        <p className="flex justify-between">Nights: <span className="font-bold text-dark-900">{msg.reservationData.nights} Nights</span></p>
                        <div className="pt-2 border-t flex justify-between text-sm font-black text-dark-900">
                          <span>Total</span>
                          <span>${msg.reservationData.totalPrice}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setPendingReservation(msg.reservationData!);
                          setShowVisaModal(true);
                        }}
                        className="w-full py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition shadow-lg shadow-gold-500/30"
                      >
                        Proceed to Visa Payment
                      </button>
                    </motion.div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-gray-400 text-xs font-medium animate-pulse">
                  <Loader2 className="animate-spin" size={14}/> Lux is thinking...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2 items-center bg-gray-100 rounded-2xl px-4 py-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 bg-transparent py-3 outline-none text-sm"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="p-2 text-dark-900 hover:text-gold-600 transition disabled:opacity-30"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
