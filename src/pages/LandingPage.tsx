import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import { Link, useNavigate } from 'react-router-dom';

const TOTAL_FRAMES = 240;

const LandingPage: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isNavVisible, setIsNavVisible] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const navigate = useNavigate();

    useEffect(() => {
        const preloadImages = async () => {
            const loadedImages: HTMLImageElement[] = new Array(240);
            let loadedCount = 0;
            const batchSize = 10; // Load 10 frames at a time in parallel

            const loadFrame = (i: number) => {
                return new Promise<void>((resolve) => {
                    const img = new Image();
                    img.src = `/frames/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
                    img.onload = () => {
                        loadedImages[i - 1] = img;
                        loadedCount++;
                        setLoadingProgress((loadedCount / 240) * 100);
                        resolve();
                    };
                    img.onerror = () => {
                        console.warn(`Frame ${i} failed`);
                        loadedCount++;
                        resolve();
                    };
                });
            };

            // Load in batches to avoid overwhelming the browser/network
            for (let i = 1; i <= 240; i += batchSize) {
                const batch = [];
                for (let j = i; j < i + batchSize && j <= 240; j++) {
                    batch.push(loadFrame(j));
                }
                await Promise.all(batch);

                // Low-latency entry: if we have 60 frames (25%), we can technically start rendering 
                // while the rest continue in the background for a smoother feel.
                if (i === 1) { // After the first batch (frames 1-10)
                    setImages([...loadedImages.filter(img => img !== undefined)]);
                }
            }

            setImages(loadedImages.filter(img => img !== undefined));
        };

        preloadImages();

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        const handleScroll = () => {
            setIsNavVisible(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            lenis.destroy();
        };
    }, []);

    useEffect(() => {
        if (!canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        const render = (progress: number) => {
            const frameIndex = Math.min(
                TOTAL_FRAMES - 1,
                Math.floor(progress * (TOTAL_FRAMES - 1))
            );

            const img = images[frameIndex];
            if (!img || !img.complete) return;

            context.clearRect(0, 0, canvas.width, canvas.height);

            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        const unsubscribe = smoothProgress.on("change", (latest) => {
            render(latest);
        });

        render(smoothProgress.get());
        return () => unsubscribe();
    }, [images, smoothProgress]);

    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth * window.devicePixelRatio;
                canvasRef.current.height = window.innerHeight * window.devicePixelRatio;
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div ref={containerRef} className="scrollytelling-container" style={{ height: '1200vh' }}>
            <div className="noise-overlay" />
            <motion.div
                className="scroll-progress"
                style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
            />

            {loadingProgress < 40 && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: '#050505', display: 'flex', flexDirection: 'column',
                    justifyContent: 'center', alignItems: 'center', zIndex: 1000,
                    color: 'white', fontFamily: 'Inter'
                }}>
                    <h2 style={{ letterSpacing: '0.4em', marginBottom: '1rem', fontSize: '0.8rem' }}>CALIBRATING ENGINE</h2>
                    <div style={{ width: '200px', height: '2px', backgroundColor: 'rgba(255,255,255,0.1)' }}>
                        <div style={{ width: `${(loadingProgress / 40) * 100}%`, height: '100%', backgroundColor: '#FF0000', transition: 'width 0.3s' }} />
                    </div>
                    <p style={{ marginTop: '1rem', fontSize: '0.6rem', color: '#333', letterSpacing: '0.1em' }}>INITIALIZING CORE... {Math.round(loadingProgress)}%</p>
                </div>
            )}

            <canvas ref={canvasRef} style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0 }} />

            <nav className="glass-navbar" style={{
                opacity: isNavVisible ? 1 : (loadingProgress >= 40 ? 0.3 : 0),
                transform: isNavVisible ? 'translateY(0)' : 'translateY(-20px)',
                pointerEvents: isNavVisible || loadingProgress >= 40 ? 'auto' : 'none'
            }}>
                <Link to="/" className="nav-logo">CARBON SERIES V1</Link>
                <div className="nav-links">
                    <Link to="/craftsmanship" className="nav-link">Craftsmanship</Link>
                    <Link to="/movement" className="nav-link">Movement</Link>
                    <Link to="/specs" className="nav-link">Specs</Link>
                    <Link to="/login" className="nav-link">Portal</Link>
                </div>
                <button className="cta-button" onClick={() => navigate('/reserve')}>Reserve Piece</button>
            </nav>

            {/* Section 1: Introduction */}
            <section className="section center" style={{ height: '200vh' }}>
                <motion.div
                    className="section-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                >
                    <span style={{ color: 'var(--accent-red)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.4em' }}>CHAPTER 01</span>
                    <h1 className="headline" style={{ fontSize: '6rem' }}>Universal Motion</h1>
                    <p className="subheadline">Where engineering meets celestial mechanics.</p>
                </motion.div>
            </section>

            {/* Section 2: Deconstruction */}
            <section className="section left" style={{ height: '200vh' }}>
                <motion.div
                    className="section-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <span style={{ color: 'var(--accent-red)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2em' }}>THE ANATOMY</span>
                    <h2 className="headline" style={{ fontSize: '4rem', marginTop: '1rem' }}>Surgical Precision</h2>
                    <p className="subheadline">
                        Witness the explosion of 342 components. Each part is a testament
                        to our obsession with weight and durability.
                    </p>
                </motion.div>
            </section>

            {/* Section 3: Material Focus */}
            <section className="section right" style={{ height: '200vh' }}>
                <motion.div
                    className="section-content"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <span style={{ color: 'var(--accent-red)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2em' }}>NTPT CARBON</span>
                    <h2 className="headline" style={{ fontSize: '4rem', marginTop: '1rem' }}>Forged in Chaos</h2>
                    <p className="subheadline">
                        Unique marbled patterns emerge from extreme pressure, ensuring
                        no two V1 timepieces are ever identical.
                    </p>
                </motion.div>
            </section>

            {/* Section 4: Blueprint Reveal */}
            <section className="section center" style={{ height: '200vh' }}>
                <motion.div
                    className="section-content"
                    initial={{ opacity: 0, scale: 1.1 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5 }}
                >
                    <img src="/blueprint.png" style={{ width: '80%', filter: 'invert(1) brightness(1.5) opacity(0.3)', marginBottom: '4rem' }} alt="Structure" />
                    <h2 className="headline" style={{ fontSize: '3rem' }}>The Blueprint</h2>
                    <p className="subheadline" style={{ maxWidth: '600px', margin: '1rem auto' }}>
                        Every micron is accounted for. Zero tolerance for error.
                    </p>
                </motion.div>
            </section>

            {/* Section 5: Final Reassembly */}
            <section className="section center" style={{ height: '200vh' }}>
                <motion.div
                    className="section-content"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    <span style={{ color: 'var(--accent-red)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.4em' }}>FINALE</span>
                    <h2 className="headline" style={{ fontSize: '6rem' }}>Infinite Horizon</h2>
                    <div style={{ marginTop: '3rem' }}>
                        <button className="cta-outline" onClick={() => window.location.href = '/reserve'}>Secure Your Allocation</button>
                    </div>
                    <p style={{ marginTop: '4rem', color: '#333', fontSize: '0.7rem', letterSpacing: '0.2em' }}>© 2026 CARBON HOROLOGY LAB.</p>
                </motion.div>
            </section>
        </div>
    );
};

export default LandingPage;
