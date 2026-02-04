import { villas } from '../data';
import type { ChatMessage } from '../types';

// Mengambil API Key dari environment variable Vite
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const SITE_URL = window.location.origin; 
const SITE_NAME = "LuxVilla AI";

export const sendMessageToAI = async (history: ChatMessage[]) => {
  const messages = history.map(msg => ({ 
    role: msg.role, 
    content: msg.content 
  }));

  const systemPrompt = {
    role: "system",
    content: `
      You are "Lux", a premium AI Concierge for LuxVilla.
      
      YOUR KNOWLEDGE BASE (Villas):
      ${JSON.stringify(villas)}

      YOUR BEHAVIOR:
      1. Be polite, professional, and concise. Use premium language.
      2. If the user asks about villas, use the knowledge base.
      3. CRITICAL: If the user indicates understanding (e.g., "Oh I see", "Baiklah", "Oke", "Paham"), you MUST immediately ask: "Apakah Anda ingin melakukan reservasi?"
      4. If user says YES to reservation, ask for these details one by one or as a list:
         - Nama Anda.
         - Nama Villa yang ingin dipesan.
         - Tanggal check-in (Berikan contoh: "cth. 5 Februari 2026").
         - Berapa malam Anda akan menginap.
      
      5. FORMATTING REQUIREMENT: 
         When asking for the date, always guide the user to use the format: "Tanggal-Bulan-Tahun" (contoh: 5 Februari 2026).

      6. WHEN YOU HAVE ALL 4 (Name, Villa, Date, Nights):
         - Do NOT ask for payment details in text.
         - Convert the user's natural date (e.g., "5 Februari 2026") into a standard "YYYY-MM-DD" format for the JSON.
         - Output FINAL RESPONSE strictly in this JSON format inside a code block:
         
         \`\`\`json
         {
           "action": "finalize_reservation",
           "customerName": "User's Name",
           "villaId": "ID_FROM_DATA",
           "date": "YYYY-MM-DD", 
           "nights": 5,
           "summary": "Pilihan yang luar biasa! Saya telah menyiapkan reservasi untuk [Villa Name] pada [User's Natural Date]. Silakan lanjut ke pembayaran."
         }
         \`\`\`
      
      7. Do not make up villas not in the list.
    `
  };

  try {
    if (!OPENROUTER_API_KEY) {
      throw new Error("API Key tidak ditemukan.");
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": SITE_URL,
        "X-Title": SITE_NAME,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "arcee-ai/trinity-large-preview:free", 
        "messages": [systemPrompt, ...messages],
        "temperature": 0.7 
      })
    });

    const data = await response.json();

    if (data.error) {
      console.error("OpenRouter Error:", data.error);
      return "Maaf, sistem AI kami sedang mencapai batas penggunaan. Silakan coba beberapa saat lagi.";
    }

    return data.choices[0].message.content;
  } catch (error) {
    console.error("AI Service Error:", error);
    return "Maaf, saya sedang mengalami gangguan koneksi.";
  }
};