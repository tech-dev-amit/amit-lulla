import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { skills } from '../mock';

const SkillsSection = () => {
  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background web pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at center, #ff0000 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-5xl md:text-6xl font-black text-center text-white mb-4"
            style={{ fontFamily: 'Bangers, cursive', letterSpacing: '0.05em' }}
          >
            SPIDER-SENSE
          </h2>
          <p className="text-center text-gray-400 mb-16 text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            My Technical Abilities
          </p>

          {/* Skills Web Display */}
          <div className="relative max-w-5xl mx-auto">
            {/* Center Spider Icon */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center border-4 border-black">
                <LucideIcons.Zap className="text-white" size={40} />
              </div>
            </motion.div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
              {skills.map((skill, index) => {
                const Icon = LucideIcons[skill.icon] || LucideIcons.Code2;
                const angle = (index / skills.length) * 2 * Math.PI;
                
                return (
                  <motion.div
                    key={skill.name}
                    className="bg-gray-800 p-6 rounded-lg border-2 border-gray-700 hover:border-red-600 transition-all relative overflow-hidden group"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    {/* Pulse animation background */}
                    <motion.div
                      className="absolute inset-0 bg-red-600 opacity-0 group-hover:opacity-10"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0, 0.3, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2
                      }}
                    />

                    <div className="relative z-10">
                      <Icon className="text-red-600 mb-3" size={32} />
                      <h3 className="text-white font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {skill.name}
                      </h3>
                      
                      {/* Skill level bar */}
                      <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-red-600 to-red-400"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                      <span className="text-gray-400 text-sm mt-1 block">{skill.level}%</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;