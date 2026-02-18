import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Materials: React.FC = () => {
    return (
        <div style={{ backgroundColor: '#050505', minHeight: '100vh', color: 'white' }}>
            <Navbar />
            <div className="noise-overlay" />

            <main style={{ paddingTop: '100px', paddingBottom: '100px' }}>
                <section className="section center" style={{ height: 'auto', padding: '100px 10vw' }}>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{ color: '#FF0000', letterSpacing: '0.4em', fontSize: '0.8rem', fontWeight: 700 }}
                    >
                        ELEMENTAL COMPOSITION
                    </motion.span>
                    <h1 className="headline" style={{ fontSize: '5rem', marginTop: '1rem' }}>Forged Carbon</h1>
                    <p className="subheadline" style={{ maxWidth: '600px', margin: '2rem auto' }}>
                        A fusion of aerospace-grade carbon fiber and high-temperature resin, compressed
                        to create a material that is unique to every single piece.
                    </p>
                </section>

                <section style={{ padding: '0 10vw', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px' }}>
                    <div style={{ backgroundColor: '#0A0A0C', padding: '100px 40px', border: '1px solid #111' }}>
                        <h3 className="headline" style={{ fontSize: '1.5rem', color: '#FF0000' }}>Titanium Grade 5</h3>
                        <p className="subheadline" style={{ marginTop: '1rem' }}>
                            Used for the screws and movement bridges. Offers the highest
                            strength-to-weight ratio of any metal.
                        </p>
                    </div>
                    <div style={{ backgroundColor: '#0A0A0C', padding: '100px 40px', border: '1px solid #111' }}>
                        <h3 className="headline" style={{ fontSize: '1.5rem', color: '#FF0000' }}>FKM Rubber</h3>
                        <p className="subheadline" style={{ marginTop: '1rem' }}>
                            Fluoroelastomer strap designed for extreme heat resistance
                            and high-speed comfort.
                        </p>
                    </div>
                </section>

                <div style={{ textAlign: 'center', marginTop: '100px' }}>
                    <Link to="/" className="cta-outline" style={{ textDecoration: 'none' }}>Back to Experience</Link>
                </div>
            </main>
        </div>
    );
};

export default Materials;
