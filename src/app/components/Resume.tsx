"use client"
import React from 'react';
import { motion } from "framer-motion";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, FileText, Eye, Briefcase } from 'lucide-react';

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Luka_Milanovic_Resume - Resume.pdf';
    link.download = 'Luka_Milanovic_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className='py-20 bg-gradient-to-br from-background via-background to-purple-50/20 dark:to-purple-950/10' id='resume'>
      <div className='container mx-auto px-4'>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full text-purple-600 dark:text-purple-400 text-sm font-medium mb-6">
              <Briefcase className="w-4 h-4" />
              Professional Background
            </div>
            <h2 className='text-4xl md:text-6xl leading-tight mb-6 font-bold'>
              Download My{' '}
              <span className='bg-gradient-to-r from-blue-600 via-purple-600 to-blue-400 bg-clip-text text-transparent'>
                Resume
              </span>
            </h2>
            <p className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed'>
              Get a comprehensive overview of my skills, experience, and achievements.
            </p>
          </div>

          {/* Resume Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm shadow-xl">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Preview Section */}
                  <div className="relative bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-blue-400/10 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-blue-800/20 p-8 lg:p-12 flex flex-col items-center justify-center">
                    <div className="relative w-full max-w-sm aspect-[8.5/11] bg-white dark:bg-gray-900 rounded-lg shadow-2xl overflow-hidden border-4 border-white dark:border-gray-800">
                      {/* PDF Preview using iframe */}
                      <iframe
                        src="/Luka_Milanovic_Resume - Resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
                        className="w-full h-full"
                        title="Resume Preview"
                      />

                      {/* Overlay gradient for effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Preview Icon */}
                    <div className="absolute top-8 right-8 p-3 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg">
                      <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>

                  {/* Info & Download Section */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold mb-3 text-foreground">
                          Professional Resume
                        </h3>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          Download my complete resume to learn more about my professional journey, technical expertise, and project accomplishments.
                        </p>
                      </div>

                      {/* Key Highlights */}
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg mt-0.5">
                            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">Full Technical Stack</p>
                            <p className="text-sm text-muted-foreground">Detailed overview of technologies and tools</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg mt-0.5">
                            <div className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">Work Experience</p>
                            <p className="text-sm text-muted-foreground">Professional background and achievements</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg mt-0.5">
                            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">Education & Certifications</p>
                            <p className="text-sm text-muted-foreground">Academic qualifications and credentials</p>
                          </div>
                        </div>
                      </div>

                      {/* Download Buttons */}
                      <div className="pt-6 space-y-3">
                        <Button
                          onClick={handleDownload}
                          size="lg"
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Download className="w-5 h-5 mr-2" />
                          Download Resume
                        </Button>

                        <Button
                          variant="outline"
                          size="lg"
                          className="w-full hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                          asChild
                        >
                          <a
                            href="/Luka_Milanovic_Resume - Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Eye className="w-5 h-5 mr-2" />
                            View in New Tab
                          </a>
                        </Button>
                      </div>

                      {/* File Info */}
                      <div className="pt-4 border-t border-border/50">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Format:</span> PDF • <span className="font-medium">Updated:</span> December 2025
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Additional Info */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground">
              Have questions about my experience?{' '}
              <a
                href="#contact"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                Let's chat
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
