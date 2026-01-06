import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';
import { personalInfo } from '../mock';

const AboutSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-5xl md:text-6xl font-black text-center text-white mb-16"
            style={{ fontFamily: 'Bangers, cursive', letterSpacing: '0.05em' }}
          >
            THE ORIGIN STORY
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Developer Side */}
            <motion.div
              className="bg-gray-800 p-8 rounded-lg border-4 border-red-600 relative overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600 opacity-10 rounded-full -mr-16 -mt-16" />
              <Code2 className="text-red-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Bangers, cursive' }}>
                BACKEND EXPERT
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Building scalable systems with Python, Django, and Node.js. Architecting robust applications 
                and solving complex engineering challenges. My code powers real-world solutions with 3.5+ years of experience.
              </p>
            </motion.div>

            {/* AI Side */}
            <motion.div
              className="bg-gray-800 p-8 rounded-lg border-4 border-blue-500 relative overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 opacity-10 rounded-full -ml-16 -mt-16" />
              <Sparkles className="text-blue-500 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Bangers, cursive' }}>
                GENERATIVE AI PIONEER
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Mastering LangChain, RAG workflows, and LLM integration. Building conversational agents 
                and designing intelligent systems with GPT-4, Gemini, and Claude. Leading the AI revolution.
              </p>
            </motion.div>
          </div>

          {/* Bio Section */}
          <motion.div
            className="mt-12 max-w-4xl mx-auto bg-black border-2 border-gray-700 p-8 rounded-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-gray-300 text-lg leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {personalInfo.bio}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;