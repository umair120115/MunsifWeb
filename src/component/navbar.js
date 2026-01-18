
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Phone, Info, Shield, Users, Layers } from 'lucide-react';

// const navLinks = [
//   { name: 'Services', href: '#services', icon: Layers },
//   { name: 'About', href: '#about', icon: Info },
//   { name: 'Owned & Managed By', href: '#owners', icon: Users },
//   { name: 'Policies', href: '#policies', icon: Shield },
//   { name: 'Contact', href: '#contact', icon: Phone },
// ];
const navLinks = [
  { name: 'Services', href: '/services', icon: Layers }, // Changed from #services
  { name: 'About', href: '/about', icon: Info },         // Changed from #about
  { name: 'Owned & Managed By', href: '/owners', icon: Users },
  { name: 'Policies', href: '/policies', icon: Shield },
  { name: 'Contact', href: '/contact', icon: Phone },
];
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          {/* 1. LOGO */}
          <Link href="/" className="relative z-50 flex items-center gap-2 group">
            <div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:rotate-6 transition-transform">
              JM
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-lg text-slate-900 tracking-tight">JM Munsif</span>
              <span className="text-xs text-blue-600 font-medium uppercase tracking-wider">Signage & Prints</span>
            </div>
          </Link>

          {/* 2. DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-sm">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Floating Background Animation */}
                {hoveredIndex === index && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-200/50"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}
          </nav>

          {/* Call to Action Button (Desktop) */}
          <div className="hidden lg:block">
            <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-slate-900/10">
              Get Quote
            </button>
          </div>

          {/* 3. MOBILE MENU TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-50 p-2 text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* 4. MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-50 shadow-2xl border-l border-slate-100 lg:hidden flex flex-col"
            >
              <div className="p-6 pt-24 flex-1 flex flex-col gap-2">
                <div className="mb-6 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Menu
                </div>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                    >
                      <div className="h-10 w-10 rounded-lg bg-slate-50 text-slate-500 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                        <link.icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-slate-700 group-hover:text-slate-900">
                        {link.name}
                      </span>
                      <ChevronRight className="w-4 h-4 ml-auto text-slate-300 group-hover:text-blue-400" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Footer Area */}
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <button className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-slate-900/10 active:scale-95 transition-transform">
                  Request a Quote
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}