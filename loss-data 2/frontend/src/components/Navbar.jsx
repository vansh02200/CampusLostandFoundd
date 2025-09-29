
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');
  const userName = localStorage.getItem('userName');
  const userRole = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <nav style={{
      padding: '1rem',
      background: '#1B3C53',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Logo on the left */}
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#fff' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <img src="\Lost And Found.png" alt="Logo" style={{ height: '32px', verticalAlign: 'middle', marginRight: '0.5rem' }} />
          Lost & Found
        </Link>
      </div>
      {/* Nav links on the right */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {!isLoggedIn && <Link to="/login" style={{ padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', textDecoration: 'none', color: '#fff' }}>Login</Link>}
        {!isLoggedIn && <Link to="/signup" style={{ padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', textDecoration: 'none', color: '#fff' }}>Signup</Link>}
        <Link to="/about" style={{ padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', textDecoration: 'none', color: '#fff' }}>About</Link>
        <Link to="/lost-found" style={{ padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', textDecoration: 'none', color: '#fff' }}>Reported Items</Link>
        {isLoggedIn && userRole === 'admin' && <Link to="/report" style={{ padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', textDecoration: 'none', color: '#fff' }}>Report</Link>}
        {isLoggedIn && (
          <>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500, height:'18px', padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', color: '#fff' }}>
              <span style={{ fontSize: 20, verticalAlign: 'middle' }}>👤</span> {userName}
            </span>
            <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#456882', border: '1px solid #2563eb', borderRadius: '4px', color: '#fff', cursor: 'pointer', font: 'inherit' }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
