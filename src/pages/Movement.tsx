import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Movement: React.FC = () => {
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

            <main style={{ paddingTop: '100px', position: 'relative', zIndex: 1 }}>
                <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <motion.div
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.4 }}
                        transition={{ duration: 2 }}
                        style={{
                            position: 'absolute', width: '100%', height: '100%',
                            backgroundImage: 'url(/frames/ezgif-frame-120.jpg)',
                            backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', filter: 'grayscale(100%) brightness(0.7)'
                        }}
                    />
                    <motion.div
                        className="glass-panel"
                        style={{ padding: '4rem', textAlign: 'center' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1 }}
                            style={{ color: 'var(--accent-red)', letterSpacing: '0.4em', fontSize: '0.8rem', fontWeight: 900 }}
                        >
                            MECHANICAL EXCELLENCE
                        </motion.span>
                        <h1 className="headline" style={{ fontSize: '6rem', margin: '1rem 0' }}>The Caliber V1</h1>
                        <p className="subheadline" style={{ maxWidth: '700px', margin: '0 auto' }}>
                            A zero-gravity tourbillon movement engineered for absolute accuracy under G-force
                            conditions. 72 hours of power reserve. 28,800 vibrations per hour.
                        </p>
                    </motion.div>
                </div>

                <section style={{ padding: '10vw', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
                    {[
                        { label: 'COMPONENTS', value: '342', desc: 'Hand-finished parts' },
                        { label: 'JEWELS', value: '38', desc: 'Ruby bearings' },
                        { label: 'PRECISION', value: '±2s', desc: 'Daily deviation' }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            className="glass-panel"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            style={{ padding: '3rem', borderLeft: '4px solid var(--accent-red)' }}
                        >
                            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', letterSpacing: '0.1em', fontWeight: 900 }}>{stat.label}</div>
                            <div style={{ fontSize: '3.5rem', fontWeight: 900, marginTop: '5px' }}>{stat.value}</div>
                            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', marginTop: '5px' }}>{stat.desc}</div>
                        </motion.div>
                    ))}
                </section>

                <section className="section center" style={{ padding: '150px 10vw' }}>
                    <motion.div className="glass-panel" style={{ padding: '4rem', overflow: 'hidden', position: 'relative', width: '100%', maxWidth: '1000px' }}>
                        <img src="/frames/ezgif-frame-001.jpg" style={{ width: '100%', opacity: 0.1, filter: 'blur(4px)', position: 'absolute', top: 0, left: 0 }} alt="BG" />
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <h2 className="headline" style={{ fontSize: '4rem' }}>Zero-Gravity</h2>
                            <p className="subheadline" style={{ maxWidth: '600px', margin: '2rem auto' }}>
                                Suspended by three titanium bridges, the tourbillon cage rotates once every 60 seconds,
                                negating the effects of gravity on the balance wheel.
                            </p>
                            <div style={{ marginTop: '3rem' }}>
                                <Link to="/" className="cta-outline" style={{ textDecoration: 'none' }}>Return to Experience</Link>
                            </div>
                        </div>
                    </motion.div>
                </section>
            </main>
        </div>
    );
};

export default Movement;
