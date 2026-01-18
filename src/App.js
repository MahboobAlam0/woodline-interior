import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppErrorBoundary } from './components/ErrorBoundary';
import Header from './components/Header';
import Footer from './components/Footer';




import LoadingSpinner from './components/LoadingSpinner';
import FloatingActions from './components/FloatingActions';
import NotFound from './components/NotFound';
import './App.css';

const Home = React.lazy(() => import('./components/Home'));
const Services = React.lazy(() => import('./components/Services'));
const Portfolio = React.lazy(() => import('./components/Portfolio'));
const Contact = React.lazy(() => import('./components/Contact'));
const AdminLogin = React.lazy(() => import('./components/AdminLogin'));
const AdminPanel = React.lazy(() => import('./components/AdminPanel'));

const basename = process.env.NODE_ENV === 'production' ? '/woodline-interior' : '/';

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  // Log out when leaving /admin
  useEffect(() => {
    if (location.pathname !== '/admin' && isLoggedIn) {
      setIsLoggedIn(false);
    }
    window.scrollTo(0, 0);
  }, [location, isLoggedIn]);

  const isAdminRoute = location.pathname === '/admin';

  return (
    <div className="App">
      {!isAdminRoute && <Header />}
      <AppErrorBoundary>
        <React.Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/admin" 
              element={isLoggedIn ? <AdminPanel onLogout={() => setIsLoggedIn(false)} /> : <AdminLogin onLogin={() => setIsLoggedIn(true)} />} 
            />
            <Route path="*" element={<NotFound />} /> {/* Catch-all route for 404 */}
          </Routes>
        </React.Suspense>
      </AppErrorBoundary>
      <FloatingActions />
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router basename={basename}>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;
