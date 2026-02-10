import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
    const { signup } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const result = await signup(formData.fullName, formData.email, formData.password);
        if (result.success) {
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } else {
            setError(result.message);
        }
    };

    return (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container" style={{ maxWidth: '400px' }}>
                <div className="glass-card">
                    <h1 style={{ textAlign: 'center', marginTop: 0 }}>Sign Up</h1>

                    {success ? (
                        <div style={{ textAlign: 'center', color: '#4caf50', marginBottom: '1rem' }}>
                            Registration successful! Redirecting to login...
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && <div className="error-text">{error}</div>}

                            <button type="submit" className="btn btn-primary">Sign Up</button>
                        </form>
                    )}
                    <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)' }}>
                        Already have an account? <span style={{ color: '#667eea', cursor: 'pointer' }} onClick={() => navigate('/login')}>Login</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
