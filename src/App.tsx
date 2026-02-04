import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Properties from './pages/Properties';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <Router>
      <div className="font-sans text-gray-900 antialiased selection:bg-gold-500 selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;