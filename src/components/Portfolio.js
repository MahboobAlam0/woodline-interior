import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';
import Skeleton from './ui/Skeleton';
import '../css/Portfolio.css';

function Portfolio() {
  const { data: items, loading, error } = usePortfolio();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (error) {
    return <div className="error-state">Failed to load portfolio. Please try again later.</div>;
  }

  return (
    <div className="portfolio-premium">
      <Helmet>
        <title>Portfolio | WoodLine Interior</title>
        <meta name="description" content="A curated gallery of our finest interior design projects." />
      </Helmet>

      <div className="portfolio-header-minimal">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="portfolio-subtitle"
        >
          Selected Works
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Curated Excellence
        </motion.h1>
      </div>

      <div className="portfolio-masonry-container">
        <div className="masonry-grid">
          {loading ? (
             // Render Skeleton Loaders representing the masonry layout
             Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="masonry-brick" style={{ marginBottom: '40px' }}>
                    <Skeleton style={{ height: index % 2 === 0 ? '400px' : '300px', width: '100%' }} />
                </div>
             ))
          ) : (
            items.map((item, index) => (
                <motion.div 
                  key={item.id} 
                  className={`masonry-brick ${item.size}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <div className="brick-content">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    {/* Minimal overlay for hover effect only, no text */}
                    <div className="brick-overlay-minimal"></div>
                  </div>
                </motion.div>
              ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
