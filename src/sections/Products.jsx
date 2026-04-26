import { Link } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Database, Zap, Layers, ChevronRight } from 'lucide-react';

const Products = () => {
  const products = useSelector((state) => state.products.items);

  return (
    <section id="products" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Ecosystem</h2>
          <p className="text-slate-400 max-w-xl">
            Proprietary software tools designed to turn raw geographic coordinates into strategic assets.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 gap-8">
 
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all overflow-hidden"
            >
              {/* Abstract Decorative Icon in Background */}
              <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                {index === 0 ? <Layers size={200} /> : <Zap size={200} />}
              </div>

              <div className="relative z-10">
                <span className="text-brand-primary font-mono text-sm tracking-widest uppercase mb-4 block">
                  {product.tagline}
                </span>
                <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  {product.description}
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                      {feature}
                    </div>
                  ))}
                </div>

                <Link to={`/products/${product.id}`} className="inline-flex items-center gap-2 text-white font-semibold group/btn">
                  Explore Documentation 
                  <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform text-brand-primary" />
                </Link>
              </div>

              {/* Bottom Green Line */}
              <div 
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;