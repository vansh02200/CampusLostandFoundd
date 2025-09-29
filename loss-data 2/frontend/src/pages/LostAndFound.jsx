import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function LostAndFound() {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [filter, setFilter] = useState('all');

	useEffect(() => {
		axios.get('http://localhost:8083/api/items')
			.then(res => {
				setItems(res.data);
				setLoading(false);
			})
			.catch(err => {
				setError('Failed to load reported items');
				setLoading(false);
			});
	}, []);

	const filteredItems = items.filter(item => {
		if (filter === 'all') return true;
		if (filter === 'lost') return item.status === 'Lost';
		if (filter === 'found') return item.status === 'Found';
		return true;
	});

	return (
		<div style={{ 
			maxWidth: 1200, 
			margin: '40px auto', 
			padding: 24, 
			background: '#1B3C53',   // 🔥 full page black background
			borderRadius: 12,
			color: 'white'         // make text visible on black
		}}>
			<h2 style={{ color: '#4f46e5', marginBottom: 24 }}>Reported Items</h2>
			
			<div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
				<button
					onClick={() => setFilter('all')}
					style={{
						padding: '8px 16px',
						background: filter === 'all' ? '#4f46e5' : '#e5e7eb',
						color: filter === 'all' ? 'white' : 'black',
						border: 'none',
						borderRadius: 6,
						cursor: 'pointer'
					}}
				>
					All
				</button>
				<button
					onClick={() => setFilter('lost')}
					style={{
						padding: '8px 16px',
						background: filter === 'lost' ? '#4f46e5' : '#e5e7eb',
						color: filter === 'lost' ? 'white' : 'black',
						border: 'none',
						borderRadius: 6,
						cursor: 'pointer'
					}}
				>
					Only Lost
				</button>
				<button
					onClick={() => setFilter('found')}
					style={{
						padding: '8px 16px',
						background: filter === 'found' ? '#4f46e5' : '#e5e7eb',
						color: filter === 'found' ? 'white' : 'black',
						border: 'none',
						borderRadius: 6,
						cursor: 'pointer'
					}}
				>
					Only Found
				</button>
			</div>

			{loading && <p>Loading...</p>}
			{error && <p style={{ color: 'red' }}>{error}</p>}
			
			<div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
				{filteredItems.map(item => (
					<div key={item.id} style={{ 
						background: '#1e293b', // 🔥 dark gray card
						color: 'white',
						borderRadius: 12, 
						boxShadow: '0 2px 8px rgba(255,255,255,0.1)', 
						padding: 18, 
						minWidth: 260, 
						maxWidth: 320, 
						flex: '1 1 260px' 
					}}>
						<h3 style={{ color: '#6366f1', marginBottom: 8 }}>{item.name}</h3>
						<div style={{ fontSize: 15, marginBottom: 6 }}><b>Category:</b> {item.category}</div>
						<div style={{ fontSize: 15, marginBottom: 6 }}><b>Status:</b> {item.status}</div>
						<div style={{ fontSize: 15, marginBottom: 6 }}><b>Date & Time:</b> {item.dateTime}</div>
						<div style={{ fontSize: 15, marginBottom: 6 }}><b>Location:</b> {item.location}</div>
						<div style={{ fontSize: 15, marginBottom: 6 }}><b>Contact:</b> {item.contact}</div>
						<div style={{ fontSize: 15, marginBottom: 6 }}><b>Description:</b> {item.description}</div>
						{item.imageUrl && (
							<img 
								src={`http://localhost:8083/images/${item.imageUrl}`} 
								alt="item" 
								style={{ width: '100%', marginTop: 10, borderRadius: 8 }} 
							/>
						)}
					</div>
				))}
			</div>
		</div>
	);
}
