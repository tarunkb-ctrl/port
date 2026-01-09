import React, { useState, useEffect } from 'react';
import { FiDownload } from 'react-icons/fi';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Education', href: '#education' },
        { name: 'Certifications', href: '#certifications' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <div className="logo">
                    <a href="#">
                        <img src="/logo.png" alt="Tarun Kumar Bandaru" className="logo-img" />
                    </a>
                </div>

                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href}>{link.name}</a>
                        </li>
                    ))}
                </ul>

                <a href="https://docs.google.com/document/d/1jwxuoplMgxm14u0v8BOA5wnBg62q6EP_/edit?usp=sharing&ouid=104070077525523407646&rtpof=true&sd=true" className="btn-primary" target="_blank" rel="noopener noreferrer">
                    <FiDownload /> Resume
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
