import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Specs: React.FC = () => {
    return (
        <div style={{ minHeight: '100vh', color: 'white', position: 'relative', overflow: 'hidden' }}>
            <Navbar />

            <div className="video-background">
                <video autoPlay loop muted playsInline poster="/frames/ezgif-frame-001.jpg">
                    <source src="/background.mp4" type="video/mp4" />
                </video>
                <div className="video-overlay" />
            </div>

            <div className="noise-overlay" />

            <main style={{ paddingTop: '100px', paddingBottom: '100px', position: 'relative', zIndex: 1 }}>
                <section className="section center" style={{ height: 'auto', padding: '100px 10vw' }}>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{ color: 'var(--accent-red)', letterSpacing: '0.4em', fontSize: '0.8rem', fontWeight: 900 }}
                    >
                        TECHNICAL DATA
                    </motion.span>
                    <h1 className="headline" style={{ fontSize: '5rem', marginTop: '1rem' }}>Engineered Precision</h1>
                </section>

                <section style={{ padding: '0 10vw', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px' }}>
                    <motion.div
                        className="glass-panel"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <img src="/blueprint.png" alt="Technical Blueprint" style={{ width: '100%', filter: 'invert(1) brightness(1.5) contrast(1) opacity(0.8)' }} />
                    </motion.div>
                    <motion.div
                        className="glass-panel"
                        style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h3 className="headline" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Core Specs</h3>
                        {[
                            { key: 'CASE', val: '45mm Forged Carbon' },
                            { key: 'THICKNESS', val: '13.8mm' },
                            { key: 'WATER RESISTANCE', val: '100 Meters / 10 ATM' },
                            { key: 'STRAP', val: 'FKM Rubber with Carbon Inlay' },
                            { key: 'BUCKLE', val: 'Titanium Triple Folding Clasp' },
                            { key: 'CRYSTAL', val: 'Double-side Anti-reflective Sapphire' }
                        ].map((spec, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                style={{ padding: '15px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between' }}
                            >
                                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontWeight: 900 }}>{spec.key}</span>
                                <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{spec.val}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                <section className="section center" style={{ marginTop: '100px' }}>
                    <div style={{ marginTop: '3rem' }}>
                        <Link to="/" className="cta-outline" style={{ textDecoration: 'none' }}>Return to Experience</Link>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Specs;
