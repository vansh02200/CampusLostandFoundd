import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
			try {
				const res = await axios.post('http://localhost:9090/api/users/login', { email, password });
				localStorage.setItem('token', res.data.token || 'dummy-token');
				localStorage.setItem('userName', res.data.name || email);
				localStorage.setItem('role', res.data.role || 'user');
				setMessage('Login successful!');
				setTimeout(() => navigate(res.data.role === 'admin' ? '/' : '/'), 100);
			} catch (err) {
				setMessage('Invalid email or password');
			}
	};

	return (
		<div style={{
			minHeight: '80vh',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
		}}>
			<div style={{
				background: '#fff',
				borderRadius: '16px',
				boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
				padding: '2.5rem 2rem',
				minWidth: 340,
				maxWidth: 380,
				width: '100%',
				textAlign: 'center',
			}}>
				<h2 style={{ color: '#4f46e5', marginBottom: 24 }}>Login</h2>
				<form onSubmit={handleSubmit}>
					<div style={{ marginBottom: 18, textAlign: 'left' }}>
						<label style={{ display: 'block', marginBottom: 6, color: '#555' }}>Email</label>
						<input
							type="email"
							value={email}
							onChange={e => setEmail(e.target.value)}
							required
							style={{
								width: '100%',
								padding: '10px',
								borderRadius: '8px',
								border: '1px solid #c7d2fe',
								outline: 'none',
								fontSize: 16,
								marginBottom: 4,
							}}
						/>
					</div>
					<div style={{ marginBottom: 22, textAlign: 'left' }}>
						<label style={{ display: 'block', marginBottom: 6, color: '#555' }}>Password</label>
						<input
							type="password"
							value={password}
							onChange={e => setPassword(e.target.value)}
							required
							style={{
								width: '100%',
								padding: '10px',
								borderRadius: '8px',
								border: '1px solid #c7d2fe',
								outline: 'none',
								fontSize: 16,
								marginBottom: 4,
							}}
						/>
					</div>
					<button
						type="submit"
						style={{
							width: '100%',
							padding: '12px',
							background: 'linear-gradient(90deg, #6366f1 0%, #818cf8 100%)',
							color: '#fff',
							border: 'none',
							borderRadius: '8px',
							fontWeight: 600,
							fontSize: 17,
							cursor: 'pointer',
							boxShadow: '0 2px 8px rgba(99,102,241,0.08)',
							marginBottom: 8,
							transition: 'background 0.2s',
						}}
					>
						Login
					</button>
				</form>
				{message && <p style={{ color: message.includes('success') ? '#16a34a' : '#dc2626', marginTop: 12 }}>{message}</p>}
			</div>
		</div>
	);
}
