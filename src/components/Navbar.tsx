"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <motion.nav
        className="nav-container glass-panel"
        style={{ top: '1rem', left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        initial={{ y: -100, opacity: 0, x: '-50%' }}
        animate={{ y: 0, opacity: 1, x: '-50%' }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="nav-logo" style={{ margin: 0 }}>
          WELCOME TO MY PROFILE
        </div>

        {/* Desktop Links */}
        <div className="nav-links desktop-only" style={{ display: 'flex', gap: '0.75rem' }}>
          {links.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="nav-link"
              style={{ padding: '0.6rem 1.5rem', borderRadius: '9999px', fontSize: '1.05rem', fontWeight: 600, color: 'var(--foreground)', background: 'rgba(255, 255, 255, 0.5)', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}
              whileHover={{ backgroundColor: 'var(--primary)', color: '#ffffff', borderColor: 'var(--primary)', y: -2 }}
              transition={{ duration: 0.2 }}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          style={{ background: 'transparent', border: 'none', color: 'var(--foreground)', cursor: 'pointer', padding: '0.5rem' }}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="glass-panel"
            style={{
              position: 'fixed',
              top: '6rem',
              left: '5%',
              width: '90%',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              zIndex: 49,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)'
            }}
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                style={{
                  padding: '1rem',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: 'var(--foreground)',
                  borderBottom: '1px solid rgba(0,0,0,0.05)',
                  textAlign: 'center'
                }}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
