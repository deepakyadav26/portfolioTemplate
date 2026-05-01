"use client";

import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    role: "Ecommerce Executive",
    company: "Torani India",
    duration: "Jan 2026 - Present",
    description: "Currently working as an Ecommerce Executive at Torani, where I seamlessly bridge fashion, client experience, and digital operations. I manage end-to-end client orders while closely collaborating with the customer care team to ensure a smooth and personalized experience. A key part of my role involves handling VVIP clients through one-on-one styling appointments. I also have hands-on experience with Shopify backend operations, including order processing and inventory tracking."
  },
  {
    id: 2,
    role: "Fashion Design Intern",
    company: "Torani India",
    duration: "Aug 2025 - Apr 2026",
    description: "During this journey, I gained valuable hands-on experience in the fashion industry, exploring design processes, craftsmanship, and industry practices. This opportunity helped me enhance my creativity, professional skills, and understanding of how traditional aesthetics blend with contemporary fashion."
  },
  {
    id: 3,
    role: "Fashion Stylist (Internship)",
    company: "Lukka Coutures",
    duration: "Aug 2024 - Sep 2024",
    description: "Completed an internship focusing on Fashion Styling and Fashion Accessory Design, working directly on-site to refine skills in contemporary styling."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Experience
      </motion.h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            className="glass-panel"
            style={{ padding: '2rem' }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '0.5rem' }}>{exp.role}</h3>
                <h4 style={{ color: 'var(--primary)', fontWeight: 500 }}>{exp.company}</h4>
              </div>
              <span style={{ color: 'var(--foreground)', fontSize: '0.9rem', padding: '0.25rem 0.75rem', background: 'rgba(0,0,0,0.05)', borderRadius: '9999px', fontWeight: 500 }}>
                {exp.duration}
              </span>
            </div>
            <p style={{ color: 'var(--foreground)', lineHeight: 1.6, fontWeight: 500 }}>{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
