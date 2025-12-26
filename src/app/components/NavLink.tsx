"use client"
import React from 'react';
import { motion } from 'framer-motion';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

const NavLink = ({ href, children }: NavLinkProps) => {
  return (
    <motion.a
      href={href}
      className="relative group px-4 py-2 font-bold text-foreground overflow-hidden"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Text */}
      <span className="relative z-10 inline-block transition-all duration-300 group-hover:text-blue-500 dark:group-hover:text-blue-400">
        {children}
      </span>

      {/* Animated underline */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-blue-500 dark:bg-blue-400"
        initial={{ width: 0 }}
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />

      {/* Hover background glow */}
      <motion.div
        className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/10 rounded-lg opacity-0 group-hover:opacity-100"
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.a>
  );
};

export default NavLink;
