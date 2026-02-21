import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Layout/Navbar';
import Footer from './component/Layout/Footer';
import ScrollToTop from './component/Layout/ScrollToTop';
// Page Imports
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Router>
      <ScrollToTop /> 
      <main className="bg-brand-dark min-h-screen text-slate-50 selection:bg-brand-primary/30">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </main>
    </Router>
  );
}

export default App;