import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const Confirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const ticket = location.state?.ticket;

    useEffect(() => {
        if (!ticket) {
            navigate('/');
        }
    }, [ticket, navigate]);

    if (!ticket) return null;

    return (
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
            <div className="glass-card" style={{ borderTop: '4px solid #4CAF50' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h1 style={{ color: '#4CAF50' }}>Registration Successful!</h1>
                <p style={{ fontSize: '1.2rem', color: '#ccc' }}>You are all set for the event.</p>

                <div style={{ background: '#2a2a2a', padding: '1.5rem', borderRadius: '8px', marginTop: '2rem', textAlign: 'left' }}>
                    <p><strong>Ticket ID:</strong> #{ticket.id}</p>
                    <p><strong>Event:</strong> {ticket.event ? ticket.event.name : 'Unknown Event'}</p>
                    <p><strong>Attendee:</strong> {ticket.attendeeName}</p>
                    <p><strong>Email:</strong> {ticket.attendeeEmail}</p>
                    <p><strong>Date:</strong> {new Date(ticket.registrationDate).toLocaleString()}</p>
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <button className="btn btn-outline" onClick={() => window.print()} style={{ marginRight: '1rem', width: 'auto', display: 'inline-block' }}>Print Ticket</button>
                    <Link to="/">
                        <button className="btn btn-primary" style={{ width: 'auto', display: 'inline-block' }}>Back to Home</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Confirmation;
