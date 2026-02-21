import { motion } from 'framer-motion';
import { Code2, Microscope, Map, ShieldCheck, Zap, Globe } from 'lucide-react';

const services = [
  {
    title: "Custom GIS Development",
    desc: "Bespoke mapping applications tailored to enterprise workflows, from urban planning to resource management.",
    icon: <Code2 className="text-brand-primary" />,
    size: "md:col-span-2" // Makes this card wider for visual interest
  },
  {
    title: "Spatial Data Science",
    desc: "AI/ML models to extract patterns from raw geographic coordinates.",
    icon: <Microscope className="text-brand-primary" />,
    size: "md:col-span-1"
  },
  {
    title: "Infrastructure Mapping",
    desc: "High-accuracy surveying and digital twin creation for utilities.",
    icon: <Map className="text-brand-primary" />,
    size: "md:col-span-1"
  },
  {
    title: "Geospatial Security",
    desc: "Secure data encryption for sensitive location-based enterprise assets.",
    icon: <ShieldCheck className="text-brand-primary" />,
    size: "md:col-span-2"
  }
];

const Services = () => {
  return (
    <section  id="services" className="py-24 bg-brand-dark/50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Expertise</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              We don't just provide data; we provide clarity. Our service team helps you navigate the most complex spatial challenges.
            </p>
          </div>
          <div className="flex items-center gap-4 text-brand-primary font-mono text-sm">
            <span className="w-12 h-px bg-brand-primary/30"></span>
            SERVICES
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${service.size} group relative p-8 rounded-3xl bg-brand-secondary border border-white/5 hover:border-brand-primary/30 transition-all duration-500`}
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed mb-6">
                {service.desc}
              </p>

              {/* Decorative Corner Element */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Zap size={16} className="text-brand-primary" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;