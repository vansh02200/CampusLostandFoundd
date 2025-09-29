import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


export default function Signup() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [phoneNumber, setPhoneNumber] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState('');
	const [role, setRole] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		try {
			await axios.post('http://localhost:8083/api/users/register', {
				name, email, phoneNumber, password, role
			});
			localStorage.setItem('userName', name);
		} catch (err) {
			setMessage(err.response?.data || 'Registration failed');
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
					maxWidth: 400,
					width: '100%',
					textAlign: 'center',
				}}>
					<h2 style={{ color: '#4f46e5', marginBottom: 24 }}>Signup</h2>
					<form onSubmit={handleSubmit}>
						<div style={{ marginBottom: 16, textAlign: 'left' }}>
							<label style={{ display: 'block', marginBottom: 6, color: '#555' }}>Name</label>
							<input
								type="text"
								value={name}
								onChange={e => setName(e.target.value)}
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
						<div style={{ marginBottom: 16, textAlign: 'left' }}>
							<label style={{ display: 'block', marginBottom: 6, color: '#555' }}>Role</label>
							<select
								value={role}
								onChange={e => setRole(e.target.value)}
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
							>
								<option value="" disabled>--select role--</option>
								<option value="user">User</option>
								<option value="admin">Admin</option>
							</select>
						</div>
						<div style={{ marginBottom: 16, textAlign: 'left' }}>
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
						<div style={{ marginBottom: 16, textAlign: 'left' }}>
							<label style={{ display: 'block', marginBottom: 6, color: '#555' }}>Phone Number</label>
							<input
								type="text"
								value={phoneNumber}
								onChange={e => setPhoneNumber(e.target.value)}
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
							Signup
						</button>
					</form>
					{message && <p style={{ color: message.includes('success') ? '#16a34a' : '#dc2626', marginTop: 12 }}>{message}</p>}
				</div>
			</div>
		);
	}
