import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../api';
import { Link } from 'react-router-dom';

const Home = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        // Mock data for initial display to ensure UI looks good immediately
        const mockEvents = [
            { id: 1, name: 'Hackathon 2024', description: 'Join us for a 24-hour coding challenge!', date: '2024-12-01T09:00:00', location: 'Tech Park, Auditorium A', price: 0.0 },
            { id: 2, name: 'AI & ML Workshop', description: 'Deep dive into Machine Learning basics.', date: '2024-11-15T10:00:00', location: 'Virtual (Zoom)', price: 49.99 },
            { id: 3, name: 'Startup Networking', description: 'Meet founders and investors.', date: '2024-11-20T18:00:00', location: 'Downtown Hub', price: 15.00 }
        ];

        setEvents(mockEvents);

        // Attempt to fetch real data
        axios.get(`${API_BASE_URL}/events`)
            .then(res => {
                if (res.data && res.data.length > 0) setEvents(res.data);
            })
            .catch(err => console.log("Backend not reachable yet, using mock data for demo."));
    }, []);

    return (
        <div className="container">
            <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Upcoming Events</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {events.map(event => (
                    <div key={event.id} className="glass-card">
                        <h2 style={{ marginTop: 0 }}>{event.name}</h2>
                        <p style={{ color: '#aaa', minHeight: '3rem' }}>{event.description}</p>
                        <div style={{ margin: '1rem 0', paddingTop: '1rem', borderTop: '1px solid #444' }}>
                            <p><strong>📅 Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                            <p><strong>📍 Location:</strong> {event.location}</p>
                            <p><strong>💲 Price:</strong> ${event.price}</p>
                        </div>
                        <Link to={`/register/${event.id}`}>
                            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Register Now</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
