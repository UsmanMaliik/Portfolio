import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/mockData';

const Team = () => {
  return (
    <section className="py-24 bg-brand-dark relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Leadership Team</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Our experts blend decades of academic research with enterprise-scale software engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl mb-6">
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
                
                {/* Social Overlay */}
                <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href={member.linkedin} className="w-10 h-10 rounded-full bg-[#10b981] flex items-center justify-center text-white hover:bg-white hover:text-[#10b981] transition-colors">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
              <p className="text-[#10b981] text-sm font-mono uppercase mb-4">{member.role}</p>
              <p className="text-slate-400 leading-relaxed text-sm">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
