import React from 'react';
import { FaGraduationCap, FaCertificate, FaAward } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Education.css';

const Education = () => {
    const education = [
        {
            degree: 'Masters in Data Science & Machine Learning',
            school: 'University At Albany, SUNY',
            location: 'Albany, NY, United States',
            gpa: '3.8 / 4.0',
            eqf: '7'
        },
        {
            degree: 'Bachelors in Computer Science & Information Technology',
            school: 'B V Raju Institute of Technology, JNTU',
            location: 'Hyderabad, TS, India',
            gpa: '9.21 / 10.0',
            eqf: '6'
        }
    ];

    return (
        <section className="education section" id="education">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <FaGraduationCap className="icon-gradient" /> Education
                </motion.h2>

                <div className="education-list">
                    {education.map((edu, index) => (
                        <motion.div
                            className="glass-card education-card"
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="education-content">
                                <h3 className="degree">{edu.degree}</h3>
                                <h4 className="school">{edu.school}</h4>
                                <p className="location">{edu.location}</p>
                            </div>
                            <div className="education-details">
                                <div className="detail-item">
                                    <span className="detail-label">GPA:</span>
                                    <span className="detail-value">{edu.gpa}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">EQF Level:</span>
                                    <span className="detail-value">{edu.eqf}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
