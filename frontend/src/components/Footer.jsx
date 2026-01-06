import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-black border-t-2 border-red-600 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 
                className="text-3xl font-black text-white mb-4"
                style={{ fontFamily: 'Bangers, cursive', letterSpacing: '0.05em' }}
              >
                {personalInfo.name}
              </h3>
              <p className="text-gray-400" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {personalInfo.title}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li>
                  <a href="#projects" className="text-gray-400 hover:text-red-600 transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-gray-400 hover:text-red-600 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#skills" className="text-gray-400 hover:text-red-600 transition-colors">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#resume" className="text-gray-400 hover:text-red-600 transition-colors">
                    Resume
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Connect
              </h4>
              <div className="mb-4 text-gray-400">
                <p className="mb-2">{personalInfo.phone}</p>
                <p>{personalInfo.location}</p>
              </div>
              <div className="flex gap-4">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Linkedin size={20} />
                </motion.a>
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Mail size={20} />
                </motion.a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 my-8" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
            
            <motion.p 
              className="text-gray-400 text-sm flex items-center gap-2"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              animate={{
                color: ['#9ca3af', '#ff0000', '#9ca3af']
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Built with <Heart size={16} className="fill-red-600 text-red-600" /> and AI
            </motion.p>
          </div>

          {/* Spider web decoration */}
          <div className="mt-8 text-center">
            <motion.div
              className="inline-block text-red-600 text-4xl"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              *
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;