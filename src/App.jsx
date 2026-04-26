import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Layout/Navbar';
import Footer from './component/Layout/Footer';
import ScrollToTop from './component/Layout/ScrollToTop';
// Page Imports
import Home from './pages/Home';
import About from './pages/About';
import ProductDetail from './pages/ProductDetail';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Security from './pages/Security';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

function App() {
  return (
    <Router>
      <ScrollToTop /> 
      <main className="bg-brand-dark min-h-screen text-slate-50 selection:bg-brand-primary/30 flex flex-col">
        <Navbar />
        
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
            <Route path="/security" element={<Security />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Routes>
        </div>

        <Footer />
      </main>
    </Router>
  );
}

export default App;