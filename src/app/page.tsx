"use client";

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Achievements from '@/components/Achievements';
import Projects from '@/components/Projects';
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="main-content">
      <Navbar />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <About />
        <Experience />
        <Achievements />
        <Projects />

        {/* Contact section */}
        <section id="contact" className="section" style={{ minHeight: '80vh', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {/* Background decorative glow */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(219,39,119,0.06) 0%, transparent 60%)', zIndex: -1, pointerEvents: 'none' }} />

          <motion.div
            className="glass-panel"
            style={{ padding: 'clamp(2.5rem, 6vw, 5rem) clamp(1.5rem, 5vw, 3rem)', width: '100%', maxWidth: '800px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(255, 255, 255, 0.7)', borderTop: '4px solid var(--primary)', borderRadius: '32px' }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ fontSize: 'clamp(2rem, 8vw, 4rem)', fontWeight: 900, marginBottom: 'clamp(1rem, 3vw, 1.5rem)', color: 'var(--foreground)', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
              Ready to <span style={{ color: 'var(--primary)' }}>Collaborate?</span>
            </h2>
            <p style={{ color: '#475569', fontSize: 'clamp(1rem, 3vw, 1.15rem)', maxWidth: '550px', marginBottom: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.8 }}>
              Let's create something extraordinary. Whether you're looking to curate an editorial shoot, discuss bespoke VIP styling, or elevate luxury e-commerce operations, my atelier is open.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
              <motion.a
                href="https://wa.me/916394277304"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: 'clamp(12px, 3vw, 16px) clamp(24px, 5vw, 36px)', background: '#25D366', color: 'white', fontWeight: 700, fontSize: 'clamp(0.95rem, 3vw, 1.1rem)', borderRadius: '9999px', textDecoration: 'none', boxShadow: '0 10px 25px rgba(37, 211, 102, 0.3)', flex: '1 1 auto', maxWidth: '300px' }}
                whileHover={{ scale: 1.05, y: -4, boxShadow: '0 15px 30px rgba(37, 211, 102, 0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg> WhatsApp
              </motion.a>
              <motion.a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=salmanansari221003@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: 'clamp(12px, 3vw, 16px) clamp(16px, 4vw, 36px)', background: 'var(--foreground)', color: 'white', fontWeight: 700, fontSize: 'clamp(0.8rem, 2.5vw, 1.1rem)', borderRadius: '9999px', textDecoration: 'none', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.2)', flex: '1 1 auto', maxWidth: '350px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                whileHover={{ scale: 1.05, y: -4, boxShadow: '0 15px 30px rgba(15, 23, 42, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                title="salmanansari221003@gmail.com"
              >
                <Mail size={20} style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>salmanansari221003@gmail.com</span>
              </motion.a>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
