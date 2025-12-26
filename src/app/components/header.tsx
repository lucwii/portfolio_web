"use client"
import ModeToggle from './ModeToggle';
import MobileSidebar from './MobileSidebar';
import NavLink from './NavLink';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 flex h-24 w-full items-center justify-between px-3 sm:px-8 z-30 transition-all duration-300 ${
          scrolled
            ? 'bg-popover/80 backdrop-blur-lg shadow-lg border-b border-border/50'
            : 'bg-popover'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Desktop Navigation */}
        <div className='hidden md:flex flex-row items-center gap-8 ml-20'>
          <motion.div
            className="font-bold text-2xl bg-gradient-to-r from-blue-500 via-purple-600 to-blue-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Portfolio
          </motion.div>

          <nav className="flex items-center gap-2">
            <NavLink href='#aboutme'>About Me</NavLink>
            <NavLink href='#projects'>Projects</NavLink>
            <NavLink href='#resume'>Resume</NavLink>
          </nav>
        </div>

        <div className='hidden md:flex flex-row items-center gap-4'>
          <motion.a
            href='#contact'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-700 hover:via-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            Contact Me
          </motion.a>
          <ModeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className='md:hidden relative flex h-24 w-full items-center justify-between bg-popover px-3 sm:px-8'>
          <motion.div
            className="font-bold text-xl bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Portfolio
          </motion.div>
          <div className='flex items-center gap-3'>
            <motion.button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              aria-label="Open menu"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Menu className="w-6 h-6 text-foreground" />
            </motion.button>
            <ModeToggle />
          </div>
        </div>
      </motion.header>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-24" />

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  )
}

export default Header