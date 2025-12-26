"use client"
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Home, Code2, FileText, Mail, Briefcase } from 'lucide-react';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileSidebar = ({ isOpen, onClose }: MobileSidebarProps) => {
  const navItems = [
    {
      name: 'About Me',
      href: '#aboutme',
      icon: Home,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Projects',
      href: '#projects',
      icon: Code2,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Resume',
      href: '#resume',
      icon: FileText,
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      name: 'Contact',
      href: '#contact',
      icon: Mail,
      gradient: 'from-green-500 to-emerald-500'
    },
  ];

  const handleNavClick = (href: string) => {
    onClose();
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 200
            }}
            className="fixed left-0 top-0 h-full w-80 bg-gradient-to-br from-background via-background to-blue-50/30 dark:to-blue-950/30 shadow-2xl z-50 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-bold text-2xl bg-gradient-to-r from-blue-500 via-purple-600 to-blue-400 bg-clip-text text-transparent"
                  >
                    Portfolio
                  </motion.div>
                  <motion.button
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    transition={{ delay: 0.2 }}
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6 text-foreground" />
                  </motion.button>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-2 text-sm text-muted-foreground"
                >
                  Luka Milanovic - Web Developer
                </motion.p>
              </div>

              {/* Navigation Items */}
              <nav className="flex-1 p-6">
                <div className="space-y-2">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.1 * index + 0.3,
                          type: 'spring',
                          stiffness: 100
                        }}
                      >
                        <button
                          onClick={() => handleNavClick(item.href)}
                          className="group relative w-full flex items-center gap-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 transition-all duration-300 overflow-hidden"
                        >
                          {/* Background gradient on hover */}
                          <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                          {/* Icon container */}
                          <div className={`relative p-3 rounded-lg bg-gradient-to-br ${item.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>

                          {/* Text */}
                          <span className="relative text-lg font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                            {item.name}
                          </span>

                          {/* Arrow indicator */}
                          <motion.div
                            className="relative ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                            initial={{ x: -10 }}
                            whileHover={{ x: 0 }}
                          >
                            <svg
                              className="w-5 h-5 text-blue-600 dark:text-blue-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </motion.div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="p-6 border-t border-border/50"
              >
                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-400/10 border border-blue-200/20 dark:border-blue-800/20">
                  <p className="text-sm text-muted-foreground mb-2">
                    Let's work together
                  </p>
                  <a
                    href="mailto:milanoviclukaa23@gmail.com"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Mail className="w-4 h-4" />
                    milanoviclukaa23@gmail.com
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;
