import React from 'react';

const LoadingSpinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', gap: '20px' }}>
    <div className="spinner" style={{ 
      width: '50px', 
      height: '50px', 
      border: '3px solid rgba(0,0,0,0.1)', 
      borderRadius: '50%', 
      borderTop: '3px solid #D4AF37', 
      animation: 'spin 1s linear infinite' 
    }}></div>
    <p style={{ color: '#666', fontFamily: 'Lato, sans-serif' }}>Loading...</p>
    <style>{`
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `}</style>
  </div>
);

export default LoadingSpinner;
