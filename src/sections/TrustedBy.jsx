import { motion } from 'framer-motion';

const logos = [
  "AeroSpace Dynamics",
  "EcoWater Systems",
  "UrbanTech Logistics",
  "GeoSpatial Labs",
  "Pinnacle Real Estate",
  "GlobalFreight Inc."
];

const TrustedBy = () => {
  return (
    <section className="py-12 bg-brand-dark border-t border-white/5 overflow-hidden relative">
      <div className="container mx-auto px-6 mb-6">
        <p className="text-center text-slate-500 text-sm font-mono uppercase tracking-[0.2em]">
          Trusted by Innovative Teams Worldwide
        </p>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <motion.div 
          className="flex whitespace-nowrap gap-16 md:gap-32 items-center"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
        >
          {/* Double the array for smooth infinite scroll */}
          {[...logos, ...logos].map((name, index) => (
            <span 
              key={index} 
              className="text-lg md:text-2xl font-bold text-slate-600 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:text-brand-primary transition-all cursor-default"
            >
              {name}
            </span>
          ))}
        </motion.div>

        {/* Gradient Edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-dark to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-dark to-transparent z-10" />
      </div>
    </section>
  );
};

export default TrustedBy;
