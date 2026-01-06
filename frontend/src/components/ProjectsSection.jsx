import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { projects } from '../mock';

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-black">
      <div className="container mx-auto px-4">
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
            MULTIVERSE GALLERY
          </h2>
          <p className="text-center text-gray-400 mb-16 text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Projects from Across the AI Multiverse
          </p>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-2 border-gray-800 hover:border-red-600 transition-all overflow-hidden group h-full">
                  {/* Comic panel effect */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-56 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Chromatic aberration on hover */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        mixBlendMode: 'screen',
                        background: 'linear-gradient(45deg, rgba(0,217,255,0.3), rgba(255,0,110,0.3))'
                      }}
                    />

                    {/* AI Generated Badge */}
                    {project.aiGenerated && (
                      <motion.div
                        className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold"
                        animate={{
                          boxShadow: [
                            '0 0 10px #ff0000',
                            '0 0 20px #ff0000',
                            '0 0 10px #ff0000'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Sparkles size={14} />
                        AI GENERATED
                      </motion.div>
                    )}

                    {/* Category badge */}
                    <div className="absolute top-4 left-4 bg-black bg-opacity-80 text-red-600 px-3 py-1 rounded-full text-sm font-bold border border-red-600">
                      {project.category}
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Bangers, cursive' }}>
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-4 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="bg-gray-800 text-gray-300 border-gray-700">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-red-600 hover:text-red-400 transition-colors"
                        >
                          <Github size={20} />
                          <span className="text-sm font-semibold">Code</span>
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors"
                        >
                          <ExternalLink size={20} />
                          <span className="text-sm font-semibold">Demo</span>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;