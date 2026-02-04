export default function About() {
  return (
    <div className="min-h-screen pt-24 px-4 max-w-4xl mx-auto text-center pb-20">
      <h1 className="font-serif text-5xl font-bold mb-8 text-dark-900">About LuxVilla</h1>
      <p className="text-xl text-gray-600 leading-relaxed mb-12">
        LuxVilla is a pioneer in AI-driven hospitality. We believe finding your perfect holiday home should be as seamless as a conversation with a friend. Our properties are hand-picked for their unique character, luxury amenities, and breathtaking locations.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-xl mb-4">Our Mission</h3>
            <p className="text-gray-500">To redefine luxury travel booking through technology and curated experiences.</p>
        </div>
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-xl mb-4">Technology</h3>
            <p className="text-gray-500">Powered by advanced AI to assist you 24/7 with personalized recommendations.</p>
        </div>
      </div>
    </div>
  );
}