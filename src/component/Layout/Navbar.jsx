import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { NavHashLink } from 'react-router-hash-link';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Added 'hero' to the list to track the top of the page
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

  const scrollWithOffset = (el) => {
    const yOffset = -100; 
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const NavItem = ({ to, label, sectionId }) => {
    // Logic to show dash if it's the active section OR 
    // if we are at the very top of the home page (no active section yet)
    const isActive = activeSection === sectionId && location.pathname === '/';
    
    return (
      <NavHashLink 
        smooth 
        to={to} 
        scroll={el => scrollWithOffset(el)}
        className={`relative py-2 transition-colors ${isActive ? 'text-brand-primary' : 'text-slate-300 hover:text-brand-primary'}`}
      >
        {label}
        {isActive && (
          <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-primary rounded-full" />
        )}
      </NavHashLink>
    );
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-brand-dark/90 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        <Link to="/" className="flex items-center gap-2 group">
          <Globe className="text-brand-primary" size={24} />
          <span className="text-xl font-bold tracking-tighter text-white">
            LOC<span className="text-brand-primary">TECH</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {/* Home Nav Item */}
          <NavItem to="/#hero" label="Home" sectionId="home" />
          
          <NavItem to="/#products" label="Products" sectionId="products" />
          <NavItem to="/#services" label="Services" sectionId="services" />
          <NavItem to="/#portfolio" label="Portfolio" sectionId="portfolio" />
          
          <Link 
            to="/about" 
            className={`relative py-2 transition-colors ${location.pathname === '/about' ? 'text-brand-primary' : 'text-slate-300 hover:text-brand-primary'}`}
          >
            About Us
            {location.pathname === '/about' && (
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-primary rounded-full" />
            )}
          </Link>
          
          <NavHashLink smooth to="/#contact" scroll={el => scrollWithOffset(el)}>
            <button className="bg-brand-primary/10 hover:bg-brand-primary/20 border border-brand-primary/30 text-brand-primary px-5 py-2 rounded-full transition-all">
              Contact Us
            </button>
          </NavHashLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;