"use client";

import { motion } from 'framer-motion';
import { Scissors, Sparkles, Users, Palette, Lightbulb, Camera, Video } from 'lucide-react';

const passions = [
  {
    icon: <Scissors size={28} strokeWidth={1.5} />,
    title: "Couture Design",
    description: "Crafting bespoke, avant-garde garments with an obsessive attention to detail, form, and materiality."
  },
  {
    icon: <Sparkles size={28} strokeWidth={1.5} />,
    title: "Fashion Styling",
    description: "Curating powerful visual narratives through clothing, blending contemporary trends with timeless elegance."
  },
  {
    icon: <Users size={28} strokeWidth={1.5} />,
    title: "Show Choreography",
    description: "Directing the rhythm, pace, and energy of the runway to transform a simple walk into an unforgettable performance."
  }
];

const servicesList = [
  {
    title: "Design Concepts",
    icon: <Palette size={24} />,
  },
  {
    title: "Creative Design Ideas",
    icon: <Lightbulb size={24} />,
  },
  {
    title: "Styling in PhotoShoots",
    icon: <Camera size={24} />,
  },
  {
    title: "Choreography for Fashion Campaigns & Shows",
    icon: <Video size={24} />,
  }
];

export default function About() {
  return (
    <section id="about" className="section">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

        {/* Top Section: Text */}
        <motion.div
          style={{ maxWidth: '900px' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>The Vision</h2>
          <p style={{ color: 'var(--foreground)', fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', lineHeight: 1.8, fontWeight: 500, marginBottom: '1.5rem' }}>
            Fashion is more than just fabric—it is architecture, movement, and identity. As a dedicated Fashion Designer, my world revolves around the intricate art of couture. I believe in pushing the boundaries of traditional silhouettes and breathing life into conceptual sketches.
          </p>
          <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.8 }}>
            Whether I am hand-draping a delicate paper gown, styling VVIP clients for high-profile events, or orchestrating the exact tempo of models on a runway, my goal remains the same: to create an immersive, breathtaking visual experience. I don't just design clothes; I choreograph the stories they tell.
          </p>
        </motion.div>

        {/* Bottom Section: Passions Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
          {passions.map((item, index) => (
            <motion.div
              key={item.title}
              className="glass-panel"
              style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(255,255,255,0.7)', borderTop: '4px solid var(--primary)' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}
            >
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(219, 39, 119, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--foreground)' }}>{item.title}</h3>
              <p style={{ color: '#475569', lineHeight: 1.6, fontSize: '1rem' }}>{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Current Role / Operations Section */}
        <motion.div
          className="glass-panel"
          style={{ marginTop: '4rem', padding: '3rem', background: 'rgba(255, 255, 255, 0.85)', borderRadius: '32px', position: 'relative', overflow: 'hidden' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative Background Glow */}
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(219,39,119,0.08) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }} />

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <motion.div
              style={{ alignSelf: 'center', padding: '0.8rem 2rem', borderRadius: '9999px', fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', background: 'var(--primary)', border: '1px solid var(--primary)', boxShadow: '0 4px 15px rgba(219,39,119,0.3)', textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'default', marginBottom: '0.5rem' }}
              whileHover={{ scale: 1.02, y: -2, boxShadow: '0 8px 20px rgba(219,39,119,0.4)' }}
              transition={{ duration: 0.2 }}
            >
              Current Focus: Torani
            </motion.div>

            <p style={{ color: 'var(--foreground)', fontSize: '1.15rem', lineHeight: 1.8, fontWeight: 600 }}>
              Currently working as an Ecommerce Executive at Torani, where I seamlessly bridge fashion, client experience, and digital operations.
            </p>

            <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.8 }}>
              I manage end-to-end client orders while closely collaborating with the customer care team to ensure a smooth and personalized experience. A key part of my role involves handling VVIP clients through one-on-one styling appointments, delivering tailored assistance with attention to detail.
            </p>

            <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.8 }}>
              I also bring a strong understanding of surface embroidery, print development, and placement, allowing me to effectively interpret and present design aesthetics. Additionally, I have hands-on experience with Shopify backend operations, including order processing and inventory tracking.
            </p>

            <p style={{ color: 'var(--foreground)', fontSize: '1.1rem', lineHeight: 1.8, fontWeight: 600, marginTop: '1rem', borderLeft: '4px solid var(--primary)', paddingLeft: '1.5rem', fontStyle: 'italic' }}>
              Passionate about enhancing customer journeys by combining fashion insight with operational efficiency, while contributing to overall brand growth.
            </p>
          </div>
        </motion.div>

        {/* Services / Expertise */}
        <div style={{ marginTop: '5rem', paddingBottom: '2rem' }}>
          <motion.h3
            style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--foreground)', textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Services & Expertise
          </motion.h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {servicesList.map((service, index) => (
              <motion.div
                key={service.title}
                className="glass-panel"
                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', background: 'rgba(255,255,255,0.7)', borderLeft: '4px solid var(--primary)' }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4, background: 'rgba(255,255,255,0.95)', boxShadow: '0 10px 30px rgba(219,39,119,0.1)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {service.icon}
                </div>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--foreground)', lineHeight: 1.4 }}>
                  {service.title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
