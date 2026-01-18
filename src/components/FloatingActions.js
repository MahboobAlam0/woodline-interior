import React from 'react';
import { motion } from 'framer-motion';

const FloatingActions = () => {
  const handleWhatsApp = () => {
    // Replace with actual number
    window.open('https://wa.me/919999999999?text=Hi%20WoodLine%20Interior,%20I%20would%20like%20to%20discuss%20a%20project.', '_blank');
  };

  return (
    <motion.div 
        className="floating-actions"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '15px'
        }}
    >
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsApp}
        style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#25D366',
            border: 'none',
            color: '#fff',
            fontSize: '30px',
            boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}
        title="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </motion.button>
    </motion.div>
  );
};

export default FloatingActions;
