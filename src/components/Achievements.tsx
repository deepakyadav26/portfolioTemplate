"use client";

import { motion } from 'framer-motion';
import { Award, Star } from 'lucide-react';

const achievements = [
  {
    id: 1,
    year: "2025",
    organization: "Embassy of Hungary",
    title: "Haute Couture Paper Dress Showcase",
    description: "The exclusive haute couture paper dress collection was showcased at the Hungarian embassy, demonstrating intricate craftsmanship and innovative material use."
  },
  {
    id: 2,
    year: "2024",
    organization: "Laxmi Studio",
    title: "Backstage Coordinator • BDS Fashion Show (Bharat Designer Show)",
    description: "Managed backstage operations including model line-ups, quick changes, and garment handling. Collaborated deeply with designers, stylists, and makeup teams to ensure a smooth, professional show flow."
  },
  {
    id: 3,
    year: "2024",
    organization: "Gulshan Kumar Films & TV Institute of India",
    title: "Fashion Show Coordinator • Vouge Galaxy",
    description: "Managed the coordination of all designers' outfits and accessories for the fashion show, ensuring seamless execution and flawless presentation on the runway."
  },
  {
    id: 4,
    year: "2024",
    organization: "Lukka Couture",
    title: "Fashion Stylist",
    description: "Dedicated 1-month full-time role applying contemporary styling principles to real-world couture applications."
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Achievements & Shows
      </motion.h2>

      <div style={{ position: 'relative', marginTop: '2rem' }}>
        {/* Timeline line */}
        <div style={{ position: 'absolute', left: '16px', top: '0', bottom: '0', width: '2px', background: 'var(--glass-border)' }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              style={{ position: 'relative', paddingLeft: '3rem' }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Timeline dot */}
              <div style={{ position: 'absolute', left: '8px', top: '4px', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--background)', border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem 2rem', borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--foreground)' }}>{item.title}</h3>
                  <span style={{ color: 'var(--primary)', fontWeight: 700, padding: '0.2rem 0.8rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '9999px', fontSize: '0.9rem' }}>
                    {item.year}
                  </span>
                </div>
                <h4 style={{ color: '#334155', fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={16} color="var(--primary)" /> {item.organization}
                </h4>
                <p style={{ color: 'var(--foreground)', lineHeight: 1.6, fontSize: '0.95rem', fontWeight: 500 }}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
