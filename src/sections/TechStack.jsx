import { motion } from 'framer-motion';

const tech = [
  "Esri ArcGIS", 
  "QGIS", 
  "Google Earth Engine", 
  "Python", 
  "PostGIS", 
  "React", 
  "Redux",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js"
];

const TechStack = () => {
  // We duplicate the array to ensure there's no "gap" when the animation resets
  const duplicatedTech = [...tech, ...tech];

  return (
    <section id='techstack' className="py-12 border-y border-white/5 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6 mb-8">
        <p className="text-center text-slate-500 text-sm font-mono uppercase tracking-[0.3em]">
          Powered by Industry-Leading Technologies
        </p>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative flex overflow-x-hidden group">
        <motion.div 
          className="flex whitespace-nowrap gap-12 md:gap-24 items-center"
          animate={{
            x: ['0%', '-50%'], // Moves halfway (since the list is doubled)
          }}
          transition={{
            ease: "linear",
            duration: 100, // Adjust speed here (higher = slower)
            repeat: Infinity,
          }}
        >
          {duplicatedTech.map((name, index) => (
            <span 
              key={index} 
              className="text-xl md:text-3xl font-bold text-slate-500 hover:text-brand-primary transition-colors cursor-default opacity-40 hover:opacity-100"
            >
              {name}
            </span>
          ))}
        </motion.div>

        {/* Gradient Overlays to fade the edges */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-brand-dark to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-brand-dark to-transparent z-10" />
      </div>
    </section>
  );
};

export default TechStack;