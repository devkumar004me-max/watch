import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Craftsmanship: React.FC = () => {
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
                        transition={{ duration: 1 }}
                        style={{ color: 'var(--accent-red)', letterSpacing: '0.4em', fontSize: '0.8rem', fontWeight: 900 }}
                    >
                        THE ART OF FORGING
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="headline"
                        style={{ fontSize: '5rem', marginTop: '1rem' }}
                    >
                        Sculpted by Pressure
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="subheadline"
                        style={{ margin: '2rem auto', maxWidth: '800px' }}
                    >
                        Discover the process behind the V1’s forged carbon case. A journey from raw fiber
                        to aerospace-grade horology.
                    </motion.p>
                </section>

                <section style={{ padding: '0 5vw', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '5vw', alignItems: 'center' }}>
                    <motion.div
                        className="glass-panel"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        style={{
                            height: '600px',
                            backgroundImage: 'url(/frames/ezgif-frame-001.jpg)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    />
                    <motion.div
                        className="glass-panel"
                        style={{ padding: '5vw' }}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h3 className="headline" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>100 Bars of Pressure</h3>
                        <p className="subheadline" style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                            Carbon fibers are layered by hand and then compressed under 100 bars of pressure.
                            The result is a material that is as light as plastic but stronger than steel.
                        </p>
                        <div style={{ marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
                                <div>
                                    <div style={{ color: 'var(--accent-red)', fontSize: '0.7rem', fontWeight: 900 }}>DENSITY</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>1.45 g/cm³</div>
                                </div>
                                <div>
                                    <div style={{ color: 'var(--accent-red)', fontSize: '0.7rem', fontWeight: 900 }}>STIFFNESS</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>230 GPa</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                <section className="section center" style={{ height: 'auto', padding: '200px 10vw' }}>
                    <motion.div className="glass-panel" style={{ padding: '4rem', width: '100%', maxWidth: '1000px' }}>
                        <img src="/frames/ezgif-frame-120.jpg" alt="Blueprint" style={{ width: '100%', maxWidth: '800px', opacity: 0.8, marginBottom: '4rem' }} />
                        <h2 className="headline" style={{ fontSize: '3rem' }}>Indestructible.</h2>
                        <p className="subheadline" style={{ margin: '2rem auto', maxWidth: '600px' }}>
                            The resulting case is 50% lighter than titanium and 4x stronger than stainless steel,
                            offering an unparalleled experience on the wrist.
                        </p>
                        <div style={{ marginTop: '3rem' }}>
                            <Link to="/" className="cta-outline" style={{ textDecoration: 'none' }}>Return to Experience</Link>
                        </div>
                    </motion.div>
                </section>
            </main>
        </div>
    );
};

export default Craftsmanship;
