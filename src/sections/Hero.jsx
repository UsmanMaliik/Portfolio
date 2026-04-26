import { motion } from 'framer-motion';
import { MapPin, ArrowRight, MousePointer2 } from 'lucide-react';
import { NavHashLink } from 'react-router-hash-link';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Animated Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#10b981]/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981] text-sm mb-6">
          <MapPin size={14} />
          <span>Next-Gen Geospatial Intelligence</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Intelligence in Every{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#34d399]">
            Coordinate.
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
          We bridge the gap between complex spatial data and actionable business decisions. 
          From custom GIS software to expert analytical services.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NavHashLink 
            smooth to="/#products"
            className="group flex items-center gap-2 bg-[#10b981] hover:bg-[#0f9f74] text-[#052e16] font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            View Our Solutions
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </NavHashLink>

          <NavHashLink 
            smooth to="/#contact"
            className="flex items-center gap-2 border border-slate-700 hover:bg-slate-800 py-4 px-8 rounded-lg transition-colors"
          >
            Consult an Expert
          </NavHashLink>
        </motion.div>
      </motion.div>

      {/* Floating UI Decorative Element */}
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute bottom-10 left-0 w-full flex flex-col items-center justify-center text-slate-500 opacity-50 gap-2 pointer-events-none"
      >
        <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#10b981] to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;