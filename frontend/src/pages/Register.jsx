import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../api';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const { user, token, loading: authLoading } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        attendeeName: '',
        attendeeEmail: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        } else if (user) {
            setFormData({
                attendeeName: user.fullName || '',
                attendeeEmail: user.email || ''
            });
        }
    }, [user, authLoading, navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            const response = await axios.post(`${API_BASE_URL}/tickets/register/${eventId}`, formData, config);
            const ticket = response.data;
            navigate('/confirmation', { state: { ticket } });
        } catch (err) {
            console.error(err);
            let errorMessage = 'Registration failed. Please try again.';
            if (err.response) {
                errorMessage = `Registration failed: ${err.response.data.message || err.response.statusText}`;
            } else if (err.request) {
                errorMessage = 'Network Error: Could not reach the backend. Please ensure the backend server is running.';
            } else {
                errorMessage = `Error: ${err.message}`;
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;

    return (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container" style={{ maxWidth: '500px' }}>
                <div className="glass-card">
                    <h1 style={{ textAlign: 'center', marginTop: 0 }}>Event Registration</h1>
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Enter your details below to secure your spot.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="attendeeName">Full Name</label>
                            <input
                                type="text"
                                id="attendeeName"
                                name="attendeeName"
                                value={formData.attendeeName}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Jane Doe"
                            />
                        </div>
                        <div>
                            <label htmlFor="attendeeEmail">Email Address</label>
                            <input
                                type="email"
                                id="attendeeEmail"
                                name="attendeeEmail"
                                value={formData.attendeeEmail}
                                onChange={handleChange}
                                required
                                placeholder="jane@example.com"
                            />
                        </div>

                        {error && <div className="error-text">{error}</div>}

                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Processing...' : 'Complete Registration'}
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => navigate('/')}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
