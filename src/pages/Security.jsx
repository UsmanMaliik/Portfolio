import { motion } from 'framer-motion';
import { Shield, Lock, Server, CheckCircle } from 'lucide-react';

const Security = () => {
  return (
    <div className="bg-brand-dark min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <Shield className="w-20 h-20 text-brand-primary mx-auto mb-8" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Trust & Security Center</h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            Enterprise-grade security is built into the core of our platform. We protect your most sensitive geospatial assets with military-grade encryption and strict compliance standards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          <div className="bg-brand-secondary p-8 rounded-2xl border border-white/5 text-center">
            <Lock className="w-12 h-12 text-[#10b981] mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-4">AES-256 Encryption</h3>
            <p className="text-slate-400 text-sm">All data is encrypted at rest and in transit using industry-standard protocols.</p>
          </div>
          <div className="bg-brand-secondary p-8 rounded-2xl border border-white/5 text-center">
            <Server className="w-12 h-12 text-[#10b981] mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-4">SOC 2 Type II</h3>
            <p className="text-slate-400 text-sm">Our infrastructure and processes are regularly audited for compliance and security.</p>
          </div>
          <div className="bg-brand-secondary p-8 rounded-2xl border border-white/5 text-center">
            <CheckCircle className="w-12 h-12 text-[#10b981] mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-4">GDPR Compliant</h3>
            <p className="text-slate-400 text-sm">We adhere strictly to global data privacy laws and give you full control over your data.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Security;
