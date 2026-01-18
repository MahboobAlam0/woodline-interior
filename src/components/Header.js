import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { COMPANY_INFO } from '../constants/companyInfo';
import '../css/Header.css';

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
      const headerHeight = scrolled ? '70px' : '90px';
      document.documentElement.style.setProperty('--header-height-dynamic', headerHeight);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsNavOpen(false);
  }, [location]);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <img src={logo} alt="Woodline Interior Logo" className="logo-image" />
            <div className="logo-text">
              <span className="company-name">Woodline Interior</span>
              <span className="company-tagline">Premium Interior Solutions</span>
            </div>
          </Link>
        </div>

        <nav className={`main-nav ${isNavOpen ? 'nav-open' : ''}`}>
          <ul className="nav-links">
            <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
            <li><Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>Services</Link></li>
            <li><Link to="/portfolio" className={location.pathname === '/portfolio' ? 'active' : ''}>Portfolio</Link></li>
            <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
          </ul>
        </nav>

        <div className="header-right">
          <a href={`tel:${COMPANY_INFO.contact.phone}`} className="contact-btn" style={{ textDecoration: 'none' }}>
            <span><i className="fas fa-phone-alt" style={{ marginRight: '8px' }}></i> Call Us</span>
          </a>
          
          <button 
            className={`hamburger ${isNavOpen ? 'open' : ''}`} 
            onClick={toggleNav}
            aria-label="Toggle Menu"
            aria-expanded={isNavOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
