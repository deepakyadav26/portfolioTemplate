"use client";

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Haute Couture Paper Dress",
    date: "Dec 2024 – Jan 2025",
    description: "A breathtaking exploration of fragility and form, this haute couture paper dress transforms humble material into high art. Crafted entirely from hand-treated paper, the gown features an architectural bodice sculpted with pleated origami folds, cinched at the waist to evoke delicate strength. The skirt cascades in layers of torn, tea-stained parchment and translucent rice paper, fluttering like pages in a breeze.",
    extraDescription: "Subtle hand-inked calligraphy lines the hem—an ode to forgotten letters and fleeting memories—while gold leaf accents glimmer softly, catching the light with every step. Though ephemeral, the piece exudes timeless elegance, blurring the line between fashion and poetry. This is not just a dress—it is a statement on impermanence, creativity, and the enduring beauty of craftsmanship.",
    tags: ["Fashion Styling", "Fashion Accessory Design"],
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Featured Collections
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="glass-panel"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '0.5rem' }}>{project.title}</h3>
            <span style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '1.5rem', display: 'block' }}>
              {project.date}
            </span>
            <p style={{ color: 'var(--foreground)', lineHeight: 1.6, marginBottom: '1rem', flexGrow: 1, fontWeight: 500 }}>
              {project.description}
            </p>
            <p style={{ color: 'var(--foreground)', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1, fontSize: '0.95rem', fontWeight: 500 }}>
              {project.extraDescription}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
              {project.tags.map(tag => (
                <span key={tag} style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', borderRadius: '9999px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
