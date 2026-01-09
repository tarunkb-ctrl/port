import React from 'react';
import { FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact section" id="contact">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Get In Touch
                </motion.h2>

                <div className="contact-content">
                    <motion.div
                        className="contact-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="contact-left">
                            <h3>Let's Talk</h3>
                            <p>I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to drop a message!</p>

                            <div className="contact-details">
                                <a href="mailto:tarunkbandaru@gmail.com" className="contact-item">
                                    <div className="icon-box"><FiMail /></div>
                                    <span>tarunkbandaru@gmail.com</span>
                                </a>
                                <a href="tel:+15184455149" className="contact-item">
                                    <div className="icon-box"><FiPhone /></div>
                                    <span>+1 (518) 445-5149</span>
                                </a>
                                <div className="social-row">
                                    <a href="https://www.linkedin.com/in/tarun-kumar-36b44998/" target="_blank" rel="noopener noreferrer" className="social-btn"><FiLinkedin /></a>
                                    <a href="https://github.com/tarunkumarbandaru" target="_blank" rel="noopener noreferrer" className="social-btn"><FiGithub /></a>
                                </div>
                            </div>
                        </div>

                        <div className="contact-right iframe-container">
                            <iframe
                                src="https://n8n.ctrl-apps.online/form/849437fd-77c2-4984-a95a-3372a1e132d1"
                                title="Contact Form"
                                className="contact-iframe"
                                frameBorder="0"
                                scrolling="no"
                            ></iframe>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
