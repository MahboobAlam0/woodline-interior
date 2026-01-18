import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" style={{ 
      padding: '40px', 
      textAlign: 'center', 
      maxWidth: '600px', 
      margin: '80px auto',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#d32f2f', fontSize: '2rem', marginBottom: '1rem' }}>Something went wrong</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>We apologize for the inconvenience. Our team has been notified.</p>
      <pre style={{ 
        textAlign: 'left', 
        backgroundColor: '#f5f5f5', 
        padding: '15px', 
        borderRadius: '4px',
        overflowX: 'auto',
        fontSize: '0.9rem',
        marginBottom: '30px',
        color: '#333'
      }}>
        {error.message}
      </pre>
      <button 
        onClick={resetErrorBoundary}
        style={{
          padding: '10px 25px',
          backgroundColor: '#1a1a1a',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '1rem'
        }}
      >
        Try again
      </button>
    </div>
  );
}

export const AppErrorBoundary = ({ children }) => {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Reset the state of your app so the error doesn't happen again
        window.location.reload();
      }}
    >
      {children}
    </ErrorBoundary>
  );
};
