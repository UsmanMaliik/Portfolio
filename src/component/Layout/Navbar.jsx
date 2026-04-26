import { useState, useEffect } from 'react';
import { NavHashLink } from 'react-router-hash-link';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'products', 'services', 'portfolio', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', 
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const scrollWithOffset = (el) => {
    const yOffset = -100; 
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const NavItem = ({ to, label, sectionId, mobile }) => {
    const isActive = activeSection === sectionId && location.pathname === '/';
    
    return (
      <NavHashLink 
        smooth 
        to={to} 
        scroll={el => scrollWithOffset(el)}
        className={`relative py-2 transition-colors ${isActive ? 'text-[#10b981]' : 'text-slate-300 hover:text-[#10b981]'} ${mobile ? 'text-xl' : 'text-sm font-medium'}`}
      >
        {label}
        {isActive && !mobile && (
          <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#10b981] rounded-full" />
        )}
      </NavHashLink>
    );
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled || isOpen ? 'bg-brand-dark/95 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        <Link to="/" className="group">
          <BrandMark textClassName="text-lg md:text-xl" iconClassName="h-8 w-8 md:h-9 md:w-9" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavItem to="/#hero" label="Home" sectionId="hero" />
          <NavItem to="/#products" label="Products" sectionId="products" />
          <NavItem to="/#services" label="Services" sectionId="services" />
          <NavItem to="/#portfolio" label="Portfolio" sectionId="portfolio" />
          
          <Link 
            to="/about" 
            className={`relative py-2 transition-colors text-sm font-medium ${location.pathname === '/about' ? 'text-[#10b981]' : 'text-slate-300 hover:text-[#10b981]'}`}
          >
            About Us
            {location.pathname === '/about' && (
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#10b981] rounded-full" />
            )}
          </Link>
          
          <NavHashLink smooth to="/#contact" scroll={el => scrollWithOffset(el)}>
            <button className="bg-[#10b981]/10 hover:bg-[#10b981]/20 border border-[#10b981]/30 text-[#10b981] px-5 py-2 rounded-full transition-all">
              Contact Us
            </button>
          </NavHashLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark border-b border-white/10 px-6 py-12 flex flex-col items-center gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <NavItem to="/#hero" label="Home" sectionId="hero" mobile />
          <NavItem to="/#products" label="Products" sectionId="products" mobile />
          <NavItem to="/#services" label="Services" sectionId="services" mobile />
          <NavItem to="/#portfolio" label="Portfolio" sectionId="portfolio" mobile />
          
          <Link 
            to="/about" 
            className={`relative py-2 transition-colors text-xl ${location.pathname === '/about' ? 'text-[#10b981]' : 'text-slate-300 hover:text-[#10b981]'}`}
          >
            About Us
          </Link>
          
          <NavHashLink smooth to="/#contact" scroll={el => scrollWithOffset(el)}>
            <button className="bg-[#10b981] text-[#052e16] font-bold px-8 py-3 rounded-full transition-all w-full">
              Contact Us
            </button>
          </NavHashLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;