import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import '../css/AdminLogin.css';

const AdminLogin = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Dummy authentication (replace with real API call)
    if (form.username === 'admin' && form.password === 'admin123') {
      setError('');
      if (onLogin) onLogin();
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="admin-login-premium">
      <Helmet>
        <title>Studio Access | WoodLine Interior</title>
      </Helmet>
      
      <motion.div 
        className="login-card-glass"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="login-header">
            <h2>Studio Access</h2>
            <p>Authorized Personnel Only</p>
        </div>

        <form onSubmit={handleSubmit}>
            {error && (
             <motion.div 
                className="error-message-login"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
             >
                {error}
             </motion.div>
            )}

            <div className="login-form-group">
                <label>Username</label>
                <div className="input-wrapper">
                    <i className="fas fa-user"></i>
                    <input
                        type="text"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        className="login-input"
                        placeholder="Enter username"
                        autoComplete="username"
                        required
                    />
                </div>
            </div>

            <div className="login-form-group">
                <label>Password</label>
                <div className="input-wrapper">
                     <i className="fas fa-lock"></i>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="login-input"
                        placeholder="Enter password"
                        autoComplete="current-password"
                        required
                    />
                    <span
                        onClick={() => setShowPassword(v => !v)}
                        className="toggle-password"
                        title={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? <i className="fas fa-eye-slash"></i> : <i className="fas fa-eye"></i>}
                    </span>
                </div>
            </div>

            <button type="submit" className="btn-login-premium">
                Enter Studio
            </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;