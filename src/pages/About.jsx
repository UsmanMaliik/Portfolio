import { motion } from 'framer-motion';
import { Target, Users } from 'lucide-react';
import Team from '../sections/Team';

const About = () => {
  return (
    <div id="about" className="pt-32 bg-brand-dark min-h-screen">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            Intelligence in Every <span className="text-brand-primary">Coordinate.</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-16 leading-relaxed">
            Location Technologies was founded on the principle that spatial data is the most valuable asset of the 21st century. 
            We bridge the gap between complex geographic data and actionable business decisions.
          </p>

          {/* Core Values Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-brand-secondary border border-white/5 hover:border-brand-primary/30 transition-colors">
              <Target className="text-brand-primary mb-6" size={32} />
              <h3 className="text-xl font-bold mb-4 text-white">Precision-First</h3>
              <p className="text-slate-400">In GIS, a few centimeters can mean the difference between success and failure. We prioritize accuracy above all else.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-brand-secondary border border-white/5 hover:border-brand-primary/30 transition-colors">
              <Users className="text-brand-primary mb-6" size={32} />
              <h3 className="text-xl font-bold mb-4 text-white">Human-Centric</h3>
              <p className="text-slate-400">Behind every data point is a person. Our tools are designed to be intuitive for everyone, from field workers to CEOs.</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Team Section Added Here */}
      <Team />
    </div>
  );
};

export default About;