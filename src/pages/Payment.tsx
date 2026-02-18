import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Payment: React.FC = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '100px 20px' }}>
            <Navbar />

            <div className="video-background">
                <video autoPlay loop muted playsInline poster="/frames/ezgif-frame-001.jpg">
                    <source src="/background.mp4" type="video/mp4" />
                </video>
                <div className="video-overlay" />
            </div>

            <div className="noise-overlay" />

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2px', maxWidth: '1100px', width: '100%', position: 'relative', zIndex: 1 }}>
                {/* Order Summary */}
                <motion.div
                    className="glass-panel"
                    style={{ padding: '4rem', borderRight: 'none' }}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span style={{ color: 'var(--accent-red)', letterSpacing: '0.4em', fontSize: '0.7rem', fontWeight: 900 }}>RESERVATION DETAILS</span>
                    <h2 className="headline" style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '3rem' }}>Allocation V1</h2>

                    <div style={{ display: 'flex', gap: '30px', alignItems: 'center', marginBottom: '3rem', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '2px' }}>
                        <img src="/frames/ezgif-frame-001.jpg" style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '1px' }} alt="Watch" />
                        <div>
                            <p style={{ fontWeight: 900, fontSize: '1rem', letterSpacing: '0.1em' }}>CARBON SERIES V1</p>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: '5px' }}>Forged Carbon / Sapphire Core</p>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>Acquisition Price</span>
                            <span style={{ fontWeight: 700 }}>$148,000.00</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>Priority Allocation Fee</span>
                            <span style={{ color: 'var(--accent-red)', fontWeight: 900 }}>$25,000.00</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                            <span style={{ fontWeight: 900, fontSize: '0.9rem' }}>TOTAL DEPOSIT</span>
                            <span style={{ fontWeight: 900, fontSize: '1.2rem' }}>$25,000.00</span>
                        </div>
                    </div>
                </motion.div>

                {/* Payment Form */}
                <motion.div
                    className="glass-panel"
                    style={{ padding: '4rem' }}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h3 className="headline" style={{ fontSize: '1.5rem', marginBottom: '3rem' }}>Transaction</h3>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label className="form-label">Cardholder</label>
                            <input type="text" className="form-input" placeholder="FULL NAME" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Digital Payment Key</label>
                            <input type="text" className="form-input" placeholder="•••• •••• •••• ••••" />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '3rem' }}>
                            <div className="form-group">
                                <label className="form-label">Valid Until</label>
                                <input type="text" className="form-input" placeholder="MM/YY" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Security Code</label>
                                <input type="text" className="form-input" placeholder="•••" />
                            </div>
                        </div>

                        <button className="cta-button" style={{ width: '100%', height: '60px', fontSize: '0.9rem' }}>
                            Authorize Deposit
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', textAlign: 'center' }}>
                        <Link to="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>← Back to Experience</Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Payment;
