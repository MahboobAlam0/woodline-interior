import React from 'react';
import { motion } from 'framer-motion';
import '../css/Testimonials.css';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Eleanor Sterling",
    role: "Penthouse Owner, UB City",
    text: "WoodLine transformed our shell apartment into a sanctuary. The attention to detail in the woodwork is simply unparalleled in Bangalore.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Rajeev & Meera",
    role: "Villa Renovation, Whitefield",
    text: "They didn't just design a house; they curated a lifestyle. The team's professionalism and the 'turnkey' execution were flawless.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Arjun \u0026 Ananya",
    role: "Modern Loft, Indiranagar",
    text: "We wanted something edgy yet warm. WoodLine struck that balance perfectly. Their material selection is exquisite.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section section">
      <div className="container">
        <div className="section-header-center">
            <span className="overline">Social Proof</span>
            <h2>Client Narratives</h2>
            <p className="section-desc">Stories of spaces transformed and lives elevated.</p>
        </div>

        <div className="testimonials-grid">
            {TESTIMONIALS.map((item, index) => (
                <motion.div 
                    key={item.id}
                    className="testimonial-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                >
                    <div className="quote-icon">
                        <i className="fas fa-quote-right"></i>
                    </div>
                    <p className="testimonial-text">"{item.text}"</p>
                    <div className="testimonial-author">
                        <div className="author-img">
                            <img src={item.image} alt={item.name} loading="lazy" />
                        </div>
                        <div className="author-info">
                            <h4>{item.name}</h4>
                            <span>{item.role}</span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
