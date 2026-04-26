import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const products = useSelector((state) => state.products.items);
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-brand-dark pt-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <Link to="/#products" className="text-brand-primary hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-dark min-h-screen pt-24 pb-24">
      {/* Hero Section */}
      <div className="container mx-auto px-6 mb-20">
        <Link to="/#products" className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-primary transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Products
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-brand-primary font-mono text-sm tracking-widest uppercase mb-4 block">
            {product.tagline}
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">{product.name}</h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-10">
            {product.longDescription || product.description}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-primary text-[#052e16] font-bold py-4 px-8 rounded-lg hover:bg-[#0f9f74] transition-all">
              Request Demo
            </button>
            <button className="border border-white/20 hover:bg-white/5 text-white py-4 px-8 rounded-lg transition-colors">
              View Documentation
            </button>
          </div>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="bg-brand-secondary py-20 border-y border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Key Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {product.extendedFeatures?.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-dark p-8 rounded-2xl border border-white/5"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-brand-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-slate-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="container mx-auto px-6 mt-20 text-center">
        <h2 className="text-2xl font-bold mb-8 text-slate-300">Ideal For Industries</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {product.useCases?.map((useCase, index) => (
            <span key={index} className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 font-medium">
              {useCase}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
