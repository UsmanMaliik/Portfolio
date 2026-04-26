import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { CASE_STUDIES } from '../data/mockData';

const CaseStudyDetail = () => {
  const { id } = useParams();
  const caseStudy = CASE_STUDIES.find(c => c.id === id);

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-brand-dark pt-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Case Study Not Found</h1>
        <Link to="/#portfolio" className="text-brand-primary hover:underline">Return to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-dark min-h-screen pt-24 pb-24">
      {/* Hero Header */}
      <div className="relative h-[400px] md:h-[500px] mb-16">
        <div className="absolute inset-0">
          <img 
            src={caseStudy.image} 
            alt={caseStudy.title}
            className="w-full h-full object-cover grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-end pb-12">
          <Link to="/#portfolio" className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-primary transition-colors mb-8 w-fit">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-sm font-bold border border-brand-primary/30">
              {caseStudy.client}
            </span>
            <span className="text-slate-400 text-sm">{caseStudy.industry}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl">{caseStudy.title}</h1>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-12">
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Target className="text-brand-primary" /> The Challenge
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed bg-brand-secondary p-8 rounded-2xl border border-white/5">
                {caseStudy.challenge}
              </p>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Lightbulb className="text-brand-primary" /> The Solution
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed bg-brand-secondary p-8 rounded-2xl border border-white/5">
                {caseStudy.solution}
              </p>
            </motion.section>
          </div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-[#10b981]/10 border border-[#10b981]/30 p-8 rounded-3xl">
              <TrendingUp className="text-brand-primary mb-4 w-12 h-12" />
              <h3 className="text-slate-300 text-sm uppercase tracking-widest font-mono mb-2">Key Result</h3>
              <p className="text-3xl font-bold text-white leading-tight">
                {caseStudy.result}
              </p>
            </div>

            <div className="bg-brand-secondary p-8 rounded-3xl border border-white/5">
              <h3 className="text-slate-300 text-sm uppercase tracking-widest font-mono mb-4">Project Details</h3>
              <ul className="space-y-4 text-slate-400">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Date</span>
                  <span className="text-white">{new Date(caseStudy.date).toLocaleDateString()}</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Client</span>
                  <span className="text-white">{caseStudy.client}</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span>Industry</span>
                  <span className="text-white text-right">{caseStudy.industry}</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyDetail;
