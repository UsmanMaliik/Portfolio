import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-brand-secondary p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8">Start a Conversation</h2>
          
          <form className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Full Name</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-brand-primary outline-none transition-colors" placeholder="John Doe" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Project Type</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-brand-primary outline-none transition-colors text-slate-300">
                <option>Product Inquiry (TerraStream/RouteOptima)</option>
                <option>Custom Service Inquiry</option>
                <option>General Partnership</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-sm text-slate-400">Message</label>
              <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-brand-primary outline-none transition-colors" placeholder="Tell us about your spatial data challenges..."></textarea>
            </div>

            <button className="md:col-span-2 bg-brand-primary text-brand-dark font-bold py-4 rounded-lg hover:bg-brand-primary/90 transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;