import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { certificates } from '../mock';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Card, CardContent } from './ui/card';

const CertificatesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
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
            TROPHY ROOM
          </h2>
          <p className="text-center text-gray-400 mb-16 text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Certifications & Achievements
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, rotateY: -90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="bg-gray-900 border-2 border-gray-800 hover:border-red-600 transition-all cursor-pointer group h-full">
                      <CardContent className="p-0">
                        {/* Holographic effect */}
                        <div className="relative overflow-hidden">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-red-600 via-transparent to-blue-500 opacity-0 group-hover:opacity-30"
                            animate={{
                              backgroundPosition: ['0% 0%', '100% 100%']
                            }}
                            transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                          />
                          
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-48 object-cover"
                          />

                          {/* Scan line effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-white to-transparent opacity-20"
                            animate={{ y: ['-100%', '200%'] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                          />
                        </div>

                        <div className="p-4">
                          <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            {cert.title}
                          </h3>
                          <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                          <p className="text-red-600 text-sm font-bold">{cert.date}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>

                  <DialogContent className="bg-gray-900 border-red-600 text-white">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold" style={{ fontFamily: 'Bangers, cursive' }}>
                        {cert.title}
                      </DialogTitle>
                    </DialogHeader>
                    
                    <div className="mt-4">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full rounded-lg mb-4"
                      />
                      
                      <div className="space-y-2">
                        <p className="text-gray-300">
                          <span className="font-bold text-white">Issuer:</span> {cert.issuer}
                        </p>
                        <p className="text-gray-300">
                          <span className="font-bold text-white">Date:</span> {cert.date}
                        </p>
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-red-600 hover:text-red-400 transition-colors mt-4"
                        >
                          <ExternalLink size={20} />
                          <span className="font-semibold">View Credential</span>
                        </a>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificatesSection;