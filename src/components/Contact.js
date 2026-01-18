import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../constants/companyInfo';
import { useContact } from '../hooks/useContact';
import '../css/Contact.css';

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-premium">
      <Helmet>
        <title>Contact | {COMPANY_INFO.name}</title>
        <meta name="description" content={`Reach out to ${COMPANY_INFO.name}. Let's create something extraordinary.`} />
      </Helmet>

      <section className="contact-hero-minimal">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Start a Conversation
        </motion.h1>
      </section>

      <div className="contact-split-layout">
        <div className="contact-col left">
          <motion.div 
            className="info-block"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="subtitle">The Atelier</span>
            <h3>Visit Us</h3>
            <p>{COMPANY_INFO.address.line1}</p>
            <p>{COMPANY_INFO.address.line2}</p>
            <p>{COMPANY_INFO.address.line3}</p>
          </motion.div>

          {/* New Inquiry Form */}
          <motion.div
             className="inquiry-form-wrapper"
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.3 }}
          >
              <span className="subtitle">Send a Message</span>
              <ContactForm />
          </motion.div>
        </div>

        <div className="contact-col right">
            <div className="map-wrapper">
                <iframe 
                    title="Woodline Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15556.1265215758!2d77.610116!3d12.919762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU1JzExLjEiTiA3N8KwMzYnMzYuNCJF!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, filter: 'grayscale(100%) contrast(1.2)' }} 
                    allowFullScreen="" 
                    loading="lazy"
                ></iframe>
                <div className="map-overlay-info">
                    <h3>Availability</h3>
                    <p>{COMPANY_INFO.contact.hours}</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function ContactForm() {
    const { submitForm, submitting, success, error } = useContact();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        submitForm(formData);
    };

    if (success) return <div className="success-message"><h3>Message Sent</h3><p>We will be in touch shortly.</p></div>;

    return (
        <form onSubmit={handleSubmit} className="contact-form-minimal">
            <div className="form-group">
                <input 
                    type="text" 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                />
            </div>
            <div className="form-group">
                <input 
                    type="email" 
                    placeholder="Email Address" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required 
                />
            </div>
            <div className="form-group">
                <textarea 
                    placeholder="Tell us about your space..." 
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                ></textarea>
            </div>
            {error && <p className="error-text">Something went wrong. Please try again.</p>}
            <button type="submit" className="btn-submit" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Inquiry'}
            </button>
        </form>
    );
}

export default Contact;