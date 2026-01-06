import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Code, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { experience, education, skills } from '../mock';
import { toast } from '../hooks/use-toast';

const ResumeSection = () => {
  const [analyzing, setAnalyzing] = useState(false);

  const handleDownloadPDF = () => {
    setAnalyzing(true);
    
    // Web-launcher animation simulation
    setTimeout(() => {
      toast({
        title: "Web Launched!",
        description: "Your resume PDF has been downloaded.",
      });
      setAnalyzing(false);
      
      // Create a mock PDF download
      const link = document.createElement('a');
      link.href = 'https://customer-assets.emergentagent.com/job_spider-code/artifacts/w2uj344i_Amit%20Lulla%20Resume%20-26.pdf';
      link.download = 'Amit_Lulla_Resume.pdf';
      link.target = '_blank';
      link.click();
    }, 1500);
  };

  return (
    <section className="py-20 bg-black">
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
            STARK TECH DASHBOARD
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Interactive Resume Interface
          </p>

          <div className="max-w-5xl mx-auto">
            {/* Download Button */}
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.button
                onClick={handleDownloadPDF}
                className="relative inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-full hover:bg-red-700 transition-all overflow-hidden group"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={analyzing}
              >
                {analyzing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Zap size={24} />
                    </motion.div>
                    LAUNCHING WEB...
                  </>
                ) : (
                  <>
                    <Download size={24} />
                    DOWNLOAD RESUME
                  </>
                )}
                
                {/* Web-shooting effect */}
                {analyzing && (
                  <motion.div
                    className="absolute inset-0 bg-white opacity-20"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                )}
              </motion.button>
            </motion.div>

            {/* Interactive Dashboard */}
            <Card className="bg-gray-900 border-2 border-red-600">
              <CardContent className="p-6">
                <Tabs defaultValue="experience" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-gray-800 mb-6">
                    <TabsTrigger value="experience" className="data-[state=active]:bg-red-600">
                      <Briefcase className="mr-2" size={18} />
                      Experience
                    </TabsTrigger>
                    <TabsTrigger value="education" className="data-[state=active]:bg-red-600">
                      <GraduationCap className="mr-2" size={18} />
                      Education
                    </TabsTrigger>
                    <TabsTrigger value="skills" className="data-[state=active]:bg-red-600">
                      <Code className="mr-2" size={18} />
                      Skills
                    </TabsTrigger>
                  </TabsList>

                  {/* Experience Tab */}
                  <TabsContent value="experience" className="space-y-6">
                    {experience.map((exp, index) => (
                      <motion.div
                        key={exp.id}
                        className="bg-gray-800 p-6 rounded-lg border-l-4 border-red-600"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Bangers, cursive' }}>
                          {exp.title}
                        </h3>
                        <p className="text-red-600 font-semibold mb-1">{exp.company}</p>
                        <p className="text-gray-400 text-sm mb-3">{exp.period}</p>
                        <p className="text-gray-300 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1 bg-gray-900 text-red-600 text-sm rounded-full border border-red-600"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </TabsContent>

                  {/* Education Tab */}
                  <TabsContent value="education" className="space-y-6">
                    {education.map((edu, index) => (
                      <motion.div
                        key={edu.degree}
                        className="bg-gray-800 p-6 rounded-lg border-l-4 border-blue-500"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Bangers, cursive' }}>
                          {edu.degree}
                        </h3>
                        <p className="text-blue-500 font-semibold mb-1">{edu.school}</p>
                        <p className="text-gray-400 text-sm mb-2">{edu.year}</p>
                        <p className="text-gray-300" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          Focus: {edu.focus}
                        </p>
                      </motion.div>
                    ))}
                  </TabsContent>

                  {/* Skills Tab */}
                  <TabsContent value="skills" className="space-y-4">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        className="bg-gray-800 p-4 rounded-lg"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">{skill.name}</span>
                          <span className="text-red-600 font-bold">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-red-600 to-red-400"
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: index * 0.05 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;