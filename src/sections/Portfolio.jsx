import { motion } from 'framer-motion';
import { ExternalLink, TrendingDown, Activity } from 'lucide-react';
import map from '../assets/map.jpg';
import world from '../assets/world.jpg';
const projects = [
  {
    title: "Smart City Infrastructure",
    client: "Metropolis X",
    challenge: "No centralized way to track underground water utility leaks.",
    result: "22% reduction in water waste",
    icon: <TrendingDown className="text-emerald-400" />,
    image: map,},
  {
    title: "Coastal Erosion Study",
    client: "GreenShore NGO",
    challenge: "Tracking 10 years of coastline loss using inconsistent data.",
    result: "Identified 15 high-risk zones",
    icon: <Activity className="text-brand-primary" />,
    image: world,
  }
];

const Portfolio = () => {
  return (
    <section id='portfolio' className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Proven Impact</h2>
            <p className="text-slate-400 max-w-md">Real-world solutions delivered through advanced spatial analytics.</p>
          </div>
          <button className="hidden md:block text-brand-primary font-semibold hover:underline">View All Projects</button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs border border-white/20">
                    {project.client}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                {project.title} <ExternalLink size={20} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-primary" />
              </h3>
              <p className="text-slate-400 mb-6">{project.challenge}</p>
              
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 w-fit">
                {project.icon}
                <span className="text-emerald-400 font-bold">{project.result}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;