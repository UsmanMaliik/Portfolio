import { Globe, Twitter, Linkedin, Github, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer  id="footer" className="bg-brand-dark border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="text-brand-primary" size={24} />
              <span className="text-xl font-bold tracking-tighter text-white">
                LOC<span className="text-brand-primary">TECH</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Mapping the future of global infrastructure through advanced spatial intelligence and real-time data analytics.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-brand-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-brand-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-brand-primary transition-colors"><Github size={20} /></a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className="text-white font-bold mb-6">Software</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-primary transition-colors">TerraStream Dashboard</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">RouteOptima API</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">GIS Custom Plugins</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Data Connectors</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-primary transition-colors">About LocTech</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Expertise</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-primary shrink-0" />
                <span>123 Spatial Way, Tech District,<br />San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-primary" />
                <span>solutions@loctech.ai</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono uppercase tracking-widest">
          <p>© 2026 Location Technology Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;