
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ReportItem() {
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('');
  const [contact, setContact] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', itemName);
      formData.append('category', category);
      formData.append('description', description);
      formData.append('dateTime', dateTime);
      formData.append('location', location);
      formData.append('status', status);
      formData.append('contact', contact);
      if (image) formData.append('image', image);
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8083/api/items', formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
      });
  setMessage('Report submitted! Redirecting...');
  navigate('/lost-found');
    } catch (err) {
      console.error('Report submission error:', err, err?.response);
      if (err.response && err.response.status >= 400) {
        setMessage('Failed to submit report');
      } else {
        setMessage('Network error. Please try again.');
      }
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)' }}>
  <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.12)', padding: '1.5rem 1rem', minWidth: 340, maxWidth: 520, width: '100%', textAlign: 'center' }}>
        <h2 style={{ color: '#4f46e5', marginBottom: 24 }}>Report Item</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <label>Item Name</label>
              <input type="text" value={itemName} onChange={e => setItemName(e.target.value)} required style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe', marginBottom: 4 }} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Category</label>
              <input type="text" value={category} onChange={e => setCategory(e.target.value)} required style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe', marginBottom: 4 }} />
            </div>
          </div>
          <div style={{ marginBottom: 16, textAlign: 'left' }}>
            <label>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} required style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe', minHeight: 60 }} />
          </div>
          <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <label>Date & Time</label>
              <input type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} required style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Location</label>
              <input type="text" value={location} onChange={e => setLocation(e.target.value)} required style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <label>Status</label>
              <select value={status} onChange={e => setStatus(e.target.value)} required style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe' }}>
                <option value="" disabled>--Select status--</option>
                <option value="Lost">Lost</option>
                <option value="Found">Found</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label>Contact Info</label>
              <input
                type="text"
                value={contact}
                onChange={e => {
                  // Only allow digits and max 10 characters
                  const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setContact(val);
                }}
                required
                maxLength={10}
                pattern="\d{10}"
                title="Please enter a 10-digit phone number"
                style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #c7d2fe' }}
              />
            </div>
          </div>
          <div style={{ marginBottom: 18, textAlign: 'left' }}>
            <label>Upload Image</label>
            <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} style={{ width: '100%' }} />
          </div>
          <button type="submit" style={{ width: '100%', padding: '12px', background: 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: 17, cursor: 'pointer', boxShadow: '0 2px 8px rgba(99,102,241,0.08)', marginBottom: 8, transition: 'background 0.2s' }}>Submit</button>
        </form>
        {message && <p style={{ color: '#16a34a', marginTop: 12 }}>{message}</p>}
      </div>
    </div>
  );
}
