import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useServices } from '../hooks/useServices';
import '../css/Services.css';

function Services() {
  const [activeService, setActiveService] = useState(0);
  const { data: servicesList, loading } = useServices();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
      return <div className="loading-screen">Loading Services...</div>;
  }

  return (
    <div className="services-premium">
      <Helmet>
        <title>Services | WoodLine Interior</title>
        <meta name="description" content="Explore our bespoke design services. Custom furniture, interior architecture, and luxury renovations." />
      </Helmet>

      <section className="services-hero-minimal">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Design <span className="gold-amp">&</span> Craft
          </motion.h1>
          <motion.div 
            className="hero-line"
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: 0.8, delay: 0.5 }}
          ></motion.div>
        </div>
      </section>

      <section className="services-interactive section">
        <div className="container">
          <div className="split-layout">
            
            {/* Left Side: List */}
            <div className="services-navigation">
              {servicesList.map((service, index) => (
                <motion.div 
                  key={service.id} 
                  className={`service-nav-item ${index === activeService ? 'active' : ''}`}
                  onClick={() => setActiveService(index)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="nav-number">{service.id}</span>
                  <h3 className="nav-title">{service.title}</h3>
                </motion.div>
              ))}
            </div>

            {/* Right Side: Content Display */}
            <div className="service-display-area">
              <AnimatePresence mode='wait'>
                <motion.div 
                  key={activeService}
                  className="service-content-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="content-image-wrapper">
                    <img src={servicesList[activeService].image} alt={servicesList[activeService].title} />
                  </div>
                  <div className="content-details">
                    <h3>{servicesList[activeService].title}</h3>
                    <p>{servicesList[activeService].description}</p>
                    <ul className="premium-features">
                      {servicesList[activeService].features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      <section className="quote-parallax">
        <div className="quote-overlay"></div>
        <div className="quote-content">
           <h2>"The details are not the details. <br/> They make the design."</h2>
           <span>- Charles Eames</span>
        </div>
      </section>
    </div>
  );
}

export default Services;