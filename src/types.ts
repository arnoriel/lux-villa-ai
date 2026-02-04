export interface Property {
  id: string;
  name: string;
  location: string;
  price: number; // per night in USD
  description: string;
  features: string[];
  image: string;
  capacity: number;
}

export interface Reservation {
  id: string;
  customerName: string;
  propertyName: string;
  date: string; // Tanggal Check-in
  nights: number; // Durasi menginap
  status: 'Booked' | 'Active' | 'Done' | 'Pending'; 
  totalPrice: number;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  isPaymentPrompt?: boolean; // Untuk trigger tombol bayar
  reservationData?: Partial<Reservation>; // Data sementara
}