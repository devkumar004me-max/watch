import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
    return (
        <nav className="glass-navbar">
            <Link to="/" className="nav-logo">CARBON SERIES V1</Link>
            <div className="nav-links">
                <Link to="/craftsmanship" className="nav-link">Craftsmanship</Link>
                <Link to="/movement" className="nav-link">Movement</Link>
                <Link to="/specs" className="nav-link">Specs</Link>
                <Link to="/login" className="nav-link">Portal</Link>
            </div>
            <button className="cta-button" onClick={() => navigate('/reserve')}>Reserve Piece</button>
        </nav>
    );
};

export default Navbar;
