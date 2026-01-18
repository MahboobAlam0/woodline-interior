import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { portfolioService } from '../services/portfolioService';
import { usePortfolio } from '../hooks/usePortfolio'; // Optional, but let's use service directly for mutation control
import '../css/AdminPanel.css';

const AdminPanel = ({ onLogout }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState(''); 
  const [uploadedItem, setUploadedItem] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [fetching, setFetching] = useState(true);

  // Fetch initial data
  useEffect(() => {
      loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
      setFetching(true);
      try {
          const data = await portfolioService.getAll();
          setPortfolioItems(data);
      } catch (err) {
          console.error("Failed to load portfolio", err);
      } finally {
          setFetching(false);
      }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setImage(file);
        setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!image) return alert('Please select an image.');
    
    setLoading(true);
    // Simulating upload
    setTimeout(() => {
       const mockItem = {
          id: Date.now(), // temp id
          title: title || 'Untitled Masterpiece',
          image: URL.createObjectURL(image), 
        };
        // Update local list
        setPortfolioItems([mockItem, ...portfolioItems]);
        setUploadedItem(mockItem);
        setMessage('Portfolio image published successfully.');
        setLoading(false);
        // Reset form
        setTitle('');
        setPreview(null);
        setImage(null);
    }, 1500);
  };

  const handleDelete = async (id) => {
      if(!window.confirm("Are you sure you want to remove this masterpiece?")) return;
      
      // Optimistic update
      setPortfolioItems(items => items.filter(item => item.id !== id));
      await portfolioService.deleteItem(id);
  };

  return (
    <div className="admin-premium">
      <Helmet>
        <title>Admin Dashboard | WoodLine Interior</title>
      </Helmet>

      {/* Dedicated Admin Navbar */}
      <nav className="admin-navbar">
        <div className="admin-brand">
            WoodLine <span>Studio</span>
        </div>
        <div className="admin-user-controls">
            <div className="admin-user-info">
                <i className="fas fa-user-circle" style={{ fontSize: '1.2rem' }}></i>
                <span>Administrator</span>
            </div>
            <button onClick={onLogout} className="btn-logout-nav" title="Sign Out">
                 <i className="fas fa-sign-out-alt"></i> Logout
            </button>
        </div>
      </nav>

      <div className="admin-container">
        
        {/* Page Content Header */}
        <div className="admin-page-header">
            <h1>Portfolio Manager</h1>
            <p>Curate your digital showroom.</p>
        </div>

        <div className="admin-grid-layout">
            {/* Upload Form */}
            <motion.div 
                className="admin-card form-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h3>Upload New Image</h3>
                <form className="admin-form" onSubmit={e => { e.preventDefault(); handleUpload(); }}>
                    <div className="upload-zone">
                        <input type="file" id="file-upload" accept="image/*" onChange={handleImageChange} hidden />
                        <label htmlFor="file-upload" className="upload-label">
                            {preview ? (
                                <img src={preview} alt="Preview" className="upload-preview-img" />
                            ) : (
                                <div className="upload-placeholder">
                                    <i className="fas fa-cloud-upload-alt"></i>
                                    <span>Click to upload image</span>
                                </div>
                            )}
                        </label>
                    </div>

                    <div className="form-group-admin">
                        <label>Image Title (Internal Reference)</label>
                        <input
                            type="text"
                            placeholder="e.g. Living Room View 1"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn-admin-submit" disabled={loading}>
                        {loading ? 'Publishing...' : 'Publish Image'}
                    </button>
                </form>

                {message && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className={`admin-message ${message.includes('fail') ? 'error' : 'success'}`}
                    >
                        <i className={`fas ${message.includes('fail') ? 'fa-exclamation-circle' : 'fa-check-circle'}`}></i>
                        {message}
                    </motion.div>
                )}
            </motion.div>

            {/* Existing Portfolio Grid */}
             <motion.div 
                className="admin-card preview-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h3>Gallery</h3>
                <div className="admin-gallery-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
                    gap: '15px', 
                    maxHeight: '600px', 
                    overflowY: 'auto',
                    paddingRight: '5px'
                }}>
                    {fetching ? (
                        <p style={{ color: '#999', colSpan: '3' }}>Loading gallery...</p>
                    ) : portfolioItems.map(item => (
                        <div key={item.id} className="admin-gallery-item" style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden', height: '120px' }}>
                            <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div className="admin-item-overlay" style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                background: 'rgba(0,0,0,0.5)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: 0,
                                transition: 'opacity 0.2s',
                                cursor: 'default'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                            >
                                <button 
                                    onClick={() => handleDelete(item.id)}
                                    title="Delete"
                                    style={{
                                        background: '#e74c3c',
                                        color: '#fff',
                                        border: 'none',
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <i className="fas fa-trash-alt" style={{ fontSize: '0.9rem' }}></i>
                                </button>
                            </div>
                        </div>
                    ))}
                    {!fetching && portfolioItems.length === 0 && (
                        <p style={{ color: '#999', gridColumn: '1/-1', textAlign: 'center' }}>Gallery is empty.</p>
                    )}
                </div>
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
