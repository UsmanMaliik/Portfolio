import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-dark border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Success Stories</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Don't just take our word for it. Hear from the leaders using our spatial intelligence platforms to drive results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-brand-secondary border border-white/5 relative group hover:border-brand-primary/30 transition-colors"
            >
              <Quote className="text-brand-primary/20 absolute top-6 right-6 w-12 h-12 rotate-180 group-hover:text-brand-primary/40 transition-colors" />
              
              <p className="text-slate-300 text-lg leading-relaxed mb-8 relative z-10">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary font-bold text-xl border border-brand-primary/30">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-brand-primary">{testimonial.role}, <span className="text-slate-400">{testimonial.company}</span></p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
