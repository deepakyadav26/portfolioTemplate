"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Link as LinkIcon, Mail } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="section" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', paddingTop: '8rem' }}>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '4rem', width: '100%', flexWrap: 'wrap-reverse' }}>

        <div style={{ flex: '1 1 500px', maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.5rem' }}
          >
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
              {["Fashion Designer", "Fashion Stylist", "Fashion Choreographer"].map((title, i) => (
                <motion.span
                  key={title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2, boxShadow: '0 8px 20px rgba(219,39,119,0.4)' }}
                  style={{
                    padding: '0.45rem 0.9rem',
                    margin: '0.1rem 0',
                    borderRadius: '9999px',
                    border: '1px solid var(--primary)',
                    color: '#ffffff',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    cursor: 'default',
                    background: 'var(--primary)',
                    boxShadow: '0 4px 12px rgba(219,39,119,0.3)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  {title}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.h1
            className="section-title"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', marginBottom: '0.5rem', marginTop: '1rem', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hi, I'm <span style={{ color: 'var(--foreground)' }}>Mohammad Salman Ansari</span>.
          </motion.h1>

          <motion.h2
            style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', fontWeight: 700, color: 'var(--primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Fashion Ecommerce Executive At Torani
          </motion.h2>

          <motion.p
            style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)', color: 'var(--foreground)', marginBottom: '3rem', maxWidth: '650px', lineHeight: 1.6, fontWeight: 500 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Ecommerce Executive at Torani | Client Order Management | VVIP Styling | Shopify Operations | Inventory Tracking
          </motion.p>

          <motion.div
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a href="#projects" className="btn-primary">
              Explore the Lookbook <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div
            style={{ display: 'flex', gap: '1.5rem', marginTop: '4rem', color: 'var(--foreground)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a href="https://www.linkedin.com/in/mohammad-salman-ansari-8730a430a/" target="_blank" rel="noopener noreferrer" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--foreground)'}>
              <LinkIcon size={24} />
            </a>
            <a href="#contact" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--foreground)'}>
              <Mail size={24} />
            </a>
          </motion.div>
        </div>

        <motion.div
          style={{ flex: '1 1 100%', maxWidth: '420px', display: 'flex', justifyContent: 'center', perspective: '1000px', margin: '0 auto', marginTop: '0' }}
          initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="glass-panel"
            style={{ position: 'relative', width: '100%', aspectRatio: '420/580', borderRadius: '32px', padding: '0.75rem 1.25rem 1.25rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transformStyle: 'preserve-3d' }}
            animate={{ y: [-15, 15, -15], rotateZ: [-1, 1, -1] }}
            transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
          >
            <div style={{ width: '100%', height: '100%', position: 'relative', borderRadius: '24px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 0 2px rgba(255,255,255,0.2)' }}>
              <Image
                src="/candidate_profile_pic.png"
                alt="Mohammad Salman Ansari"
                fill
                style={{ objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>

            {/* Decorative element */}
            <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '120px', height: '120px', background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', filter: 'blur(20px)', zIndex: -1, opacity: 0.6 }} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
