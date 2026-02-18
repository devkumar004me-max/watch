import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Login: React.FC = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <Navbar />

            <div className="video-background">
                <video autoPlay loop muted playsInline poster="/frames/ezgif-frame-001.jpg">
                    <source src="/background.mp4" type="video/mp4" />
                </video>
                <div className="video-overlay" />
            </div>

            <div className="noise-overlay" />

            <motion.div
                className="glass-panel"
                style={{ padding: '4rem', maxWidth: '480px', width: '90%' }}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <span style={{ color: 'var(--accent-red)', letterSpacing: '0.4em', fontSize: '0.7rem', fontWeight: 900 }}>SECURE ACCESS</span>
                    <h2 className="headline" style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: 0 }}>Portal</h2>
                </div>

                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label className="form-label">Identifier</label>
                        <input type="email" className="form-input" placeholder="ACCESS_ID@CARBON.V1" />
                    </div>
                    <div className="form-group" style={{ marginBottom: '3rem' }}>
                        <label className="form-label">Encryption Key</label>
                        <input type="password" className="form-input" placeholder="••••••••••••" />
                    </div>

                    <button className="cta-button" style={{ width: '100%', height: '54px', fontSize: '0.8rem' }}>
                        Authorize Access
                    </button>
                </form>

                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>
                        NEW ACQUISITIONS: <Link to="/reserve" style={{ color: 'white', textDecoration: 'none', borderBottom: '1px solid var(--accent-red)' }}>RESERVE PIECE</Link>
                    </p>
                    <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
                        <Link to="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>← Back to Experience</Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
