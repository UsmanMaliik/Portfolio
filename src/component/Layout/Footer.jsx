import { Twitter, Linkedin, Github, Mail, MapPin, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import BrandMark from './BrandMark';

const Footer = () => {
  return (
    <footer id="footer" className="bg-brand-dark border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand & Bio */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
              <BrandMark textClassName="text-lg" iconClassName="h-8 w-8" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Mapping the future of global infrastructure through advanced spatial intelligence and real-time data analytics.
            </p>
            <div className="flex gap-4">
              {/* <a href="#" className="text-slate-500 hover:text-[#10b981] transition-colors"><Twitter size={20} /></a> */}
              <a href="https://www.linkedin.com/company/locationtechnologies" target="_blank" rel="noopener noreferrer nofollow" className="text-slate-500 hover:text-[#10b981] transition-colors"><Linkedin size={20} /></a>
              <a href="https://github.com/Location-technologies" target="_blank" rel="noopener noreferrer nofollow" className="text-slate-500 hover:text-[#10b981] transition-colors"><Github size={20} /></a>
              <a href="http://locationtechnologies.io" target="_blank" rel="noopener noreferrer nofollow" className="text-slate-500 hover:text-[#10b981] transition-colors"><Globe size={20} /></a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className="text-white font-bold mb-6">Software</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/products/terrastream" className="hover:text-[#10b981] transition-colors">TerraStream Dashboard</Link></li>
              <li><Link to="/products/routeoptima" className="hover:text-[#10b981] transition-colors">RouteOptima API</Link></li>
              <li><NavHashLink smooth to="/#services" className="hover:text-[#10b981] transition-colors">GIS Custom Plugins</NavHashLink></li>
              <li><NavHashLink smooth to="/#products" className="hover:text-[#10b981] transition-colors">Data Connectors</NavHashLink></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-[#10b981] transition-colors">About Location Technologies</Link></li>
              <li><NavHashLink smooth to="/#portfolio" className="hover:text-[#10b981] transition-colors">Case Studies</NavHashLink></li>
              <li><Link to="/security" className="hover:text-[#10b981] transition-colors">Trust & Security</Link></li>
              <li><Link to="/privacy" className="hover:text-[#10b981] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#10b981] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#10b981] shrink-0" />
                <span>123 Spatial Way, Tech District,<br />San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#10b981]" />
                <span>solutions@loctech.ai</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono uppercase tracking-widest">
          <p>© 2026 Location Technologies Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;