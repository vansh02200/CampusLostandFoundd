
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const featureBoxStyle = {
  background: '#1B3C53',
  borderRadius: '12px',
  boxShadow: '0 2px 16px rgba(187, 178, 216, 0.18)',
  padding: '1.5rem 1.2rem',
  margin: '0 1rem',
  flex: '1 1 0',
  minWidth: 0,
  maxWidth: 380,
  width: '100%',
  boxSizing: 'border-box',
  textAlign: 'center',
  color: '#fff',
  border: '1px solid #334155',
};

export default function Home() {
  useEffect(() => {
    // Force body and root to 100vh and hide overflow
    document.body.style.height = '100vh';
    document.body.style.overflow = 'hidden';
    const root = document.getElementById('root');
    if (root) {
      root.style.height = '100vh';
      root.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.height = '';
      document.body.style.overflow = '';
      if (root) {
        root.style.height = '';
        root.style.overflow = '';
      }
    };
  }, []);
  return (
    <div style={{
      height: '100vh',
      minHeight: '100vh',
      maxHeight: '100vh',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
  backgroundImage: "url('\WhatsApp Image 2025-09-26 at 13.29.10_aaf36ee6.jpg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
      padding: '0',
      position: 'relative',
    }}>
      <div style={{
        width: '100%',
        maxWidth: 900,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 2,
        flex: 1,
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 40,
          marginBottom: 20,
        }}>
          <h1 style={{
            fontSize: '2.6rem',
            color: '#fff',
            fontWeight: 700,
            textAlign: 'center',
            textShadow: '0 2px 12px #232a3b',
            marginBottom: 10,
          }}>
            Lost & Found Management System
          </h1>
          <p style={{
            fontSize: '1.18rem',
            color: '#e0e7ef',
            marginBottom: 28,
            textAlign: 'center',
            fontWeight: 400,
            textShadow: '0 3px 2px #738c78b8',
          }}>
            Easily report and retrieve lost items with our system
          </p>
          <Link to="/report" style={{
            background: '#2563eb',
            color: '#fff',
            padding: '0.9rem 2.2rem',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '1.1rem',
            textDecoration: 'none',
            boxShadow: '0 2px 8px rgba(37,99,235,0.18)',
            marginTop: 8,
            marginBottom: 8,
            letterSpacing: 0.5,
            border: '1.5px solid #3b82f6',
            transition: 'background 0.2s',
            cursor: 'pointer',
          }}>
            Report Item
          </Link>
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'nowrap',
          justifyContent: 'center',
          gap: '2.2rem',
          marginTop: 20,
          marginBottom: 0,
          zIndex: 2,
          width: '100%',
          maxWidth: 1000,
          overflowX: 'hidden',
          boxSizing: 'border-box',
        }}>
          <div style={featureBoxStyle}>
            <h3 style={{ color: '#f0e8e8ff', marginBottom: 10, fontWeight: 600, fontSize: '1.18rem' }}>Easy Reporting</h3>
            <p style={{ fontSize: '1rem', color: '#e0e7ef', fontWeight: 400 }}>Quickly submit lost and found reports.</p>
          </div>
          <div style={featureBoxStyle}>
            <h3 style={{ color: '#fff', marginBottom: 10, fontWeight: 600, fontSize: '1.18rem' }}>Verified Listings</h3>
            <p style={{ fontSize: '1rem', color: '#e0e7ef', fontWeight: 400 }}>Ensuring accurate and valid reports.</p>
          </div>
          <div style={featureBoxStyle}>
            <h3 style={{ color: '#fff', marginBottom: 10, fontWeight: 600, fontSize: '1.18rem' }}>Secure System</h3>
            <p style={{ fontSize: '1rem', color: '#e0e7ef', fontWeight: 400 }}>Your data is safe and protected.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
