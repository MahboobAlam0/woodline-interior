import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { usePortfolio } from "../hooks/usePortfolio";
import { useServices } from "../hooks/useServices";
import Testimonials from "./Testimonials";
import "../css/Home.css";

function Home() {
  const navigate = useNavigate();
  const { data: portfolioItems, loading: portfolioLoading } = usePortfolio(); 
  const { data: services, loading: servicesLoading } = useServices();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const recentMasterpieces = portfolioItems.slice(0, 3);

  return (
    <div className="home-premium">
      <Helmet>
        <title>WoodLine Interior | Bespoke Luxury Living</title>
        <meta name="description" content="Experience the art of living with WoodLine Interior. We craft bespoke luxury interiors that redefine elegance and comfort." />
      </Helmet>

      {/* Immersive Hero Section */}
      <section className="hero-immersive">
        <div className="hero-bg-parallax"></div>
        <div className="hero-content-wrapper">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hero-title"
          >
            Art of <span className="gold-text">Living</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hero-subtitle"
          >
            Complete Interior Solutions: From Bespoke Furniture to Premium Finishes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hero-actions"
          >
             <button className="btn-explore" onClick={() => navigate("/portfolio")}>
                Explore Collections
             </button>
          </motion.div>
        </div>
      </section>

      {/* Editorial Services Section */}
      <section className="services-editorial section">
        <div className="container">
          <div className="section-header">
            <span className="overline">Expertise</span>
            <h2>Curated Design Services</h2>
          </div>
          
          <div className="services-list">
            {servicesLoading ? (
                <div className="loading-state">Loading Services...</div> 
            ) : (
                services.map((service, index) => (
                  <motion.div 
                    className="service-row" 
                    key={service.id}
                    onClick={() => navigate("/services")}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="service-number">{service.id}</div>
                    <div className="service-info">
                      <h3>{service.title}</h3>
                      <p>{service.shortDesc || service.description}</p>
                    </div>
                    <div className="service-arrow">
                        <i className="fas fa-arrow-right"></i>
                    </div>
                  </motion.div>
                ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Project Parallax */}
      <section className="featured-project">
        <div className="featured-content">
            <span className="featured-label">Featured Project</span>
            <h3>The Obsidian Penthouse</h3>
            <button className="btn-link" onClick={() => navigate("/portfolio")}>View Case Study</button>
        </div>
        <div className="featured-image-wrapper">
             <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1920" alt="Luxury Interior" />
        </div>
      </section>

      {/* Portfolio Gallery Typography-Led */}
      <section className="portfolio-gallery section">
        <div className="container">
          <div className="section-header-left">
            <h2>Recent <br/> Masterpieces</h2>
          </div>
          <div className="portfolio-masonry">
             {portfolioLoading ? (
                 <div className="loading-state">Loading Masterpieces...</div>
             ) : (
                recentMasterpieces.length > 0 ? recentMasterpieces.map((item, index) => (
                    <motion.div 
                        key={item.id} 
                        className="masonry-item"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <img src={item.image} alt={item.title} />
                        <div className="masonry-overlay">
                            <h4>{item.title}</h4>
                        </div>
                    </motion.div>
                )) : (
                    <p className="no-items">Portfolio is being curated...</p>
                )
             )}
          </div>
        </div>
      </section>
      
      {/* Client Testimonials */}
      <Testimonials />
      
      {/* Minimal CTA */}
      <section className="cta-minimal">
          <h2>Ready to elevate your space?</h2>
          <button className="btn-outline-gold" onClick={() => navigate("/contact")}>Start the Conversation</button>
      </section>

    </div>
  );
}

export default Home;
