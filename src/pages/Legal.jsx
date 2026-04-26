import { motion } from 'framer-motion';

const Legal = ({ title, lastUpdated, children }) => {
  return (
    <div className="bg-brand-dark min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">{title}</h1>
          <p className="text-slate-500 mb-12 font-mono text-sm uppercase tracking-widest">
            Last Updated: {lastUpdated}
          </p>

          <div className="prose prose-invert prose-emerald max-w-none prose-p:text-slate-400 prose-headings:text-white prose-a:text-[#10b981] prose-strong:text-slate-200">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Legal;
