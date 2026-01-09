import React from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="profile-img-wrapper">
                        <div className="profile-img-border">
                            <img src="/profile.jpg" alt="Tarun Kumar Bandaru" className="profile-img" />
                        </div>
                    </div>

                    <h1 className="hero-greeting">
                        Hi. <span className="gradient-text">Welcome</span>
                    </h1>
                    <h2 className="hero-name">I'm Tarun Kumar Bandaru</h2>
                    <p className="hero-role">Gen AI Engineer | Data & AI Specialist | Full Stack Developer</p>

                    <div className="hero-actions">
                        <a href="mailto:tarunkbandaru@gmail.com" className="btn-outline">
                            <FiMail /> tarunkbandaru@gmail.com
                        </a>
                        <a href="tel:+15184455149" className="btn-outline">
                            <FiPhone /> +1 (518) 445-5149
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
