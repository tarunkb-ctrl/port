import React from 'react';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Certifications.css';

const Certifications = () => {
    const certifications = [
        {
            issuer: 'Microsoft',
            title: 'Azure AI Engineer',
            link: '#',
            status: 'In Progress'
        },
        {
            issuer: 'DataBricks',
            title: 'Azure DataBricks Platform Architect',
            link: 'https://credentials.databricks.com/ab05cae3-3f20-4dc8-a3e4-0ff9365c4a2d#acc.diEhsCZR'
        },
        {
            issuer: 'Snowflake',
            title: 'SnowPro® Core Certified',
            link: 'https://achieve.snowflake.com/efc5e94b-f9cc-4e7e-8c3c-702ff677df18#acc.f8mAXbhu'
        },
        {
            issuer: 'Atlassian',
            title: 'JIRA Fundamentals',
            link: 'https://university.atlassian.com/student/award/KcgSEUrHNmfaovhfsRdv6hSF'
        },
        {
            issuer: 'DataBricks',
            title: 'Fundamentals',
            link: 'https://credentials.databricks.com/653d6897-d25d-42ad-a517-6872a5ed9531#acc.nYIiPDwW'
        },
        {
            issuer: 'DataBricks',
            title: 'Generative AI',
            link: 'https://credentials.databricks.com/0a7da97d-65af-4dc9-91ef-53b04bbd3d5d#acc.NBHs1QaK'
        },
        {
            issuer: 'Snowflake',
            title: 'Hands on Essential - Data Warehousing',
            link: 'https://achieve.snowflake.com/32058560-6b41-4dc8-b4c0-072745ff5005#acc.OQrxU0F4'
        },
        {
            issuer: 'Google',
            title: 'SQL Essentials',
            link: 'https://developers.google.com/profile/badges/playlists/android/android-basics-compose-unit-6-pathway-1'
        },
        {
            issuer: 'Snowflake',
            title: 'Hands on Essential - Data Lake',
            link: 'https://achieve.snowflake.com/254abf4c-725e-47c3-bc8f-adc4836297d1#acc.wL8aYCSx'
        },
        {
            issuer: 'MongoDB',
            title: 'M001 Basics',
            link: 'https://university.mongodb.com/course_completion/73f7aa06-5ee9-4a64-a007-df01ba6af294?utm_source=copy&utm_medium=social&utm_campaign=university_social_sharing'
        },
        {
            issuer: 'IIBA',
            title: 'ECBA (Entry Certificate in Business Analysis)',
            link: 'https://drive.google.com/file/d/19VU7AmdwDg8VCrvef6c5fgpCzrk7RJfS/view'
        },
        {
            issuer: 'University of Michigan',
            title: 'Python Data Structures',
            link: 'https://www.coursera.org/account/accomplishments/verify/X4MBMZ9DT39X?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course'
        }
    ];

    return (
        <section className="certifications section" id="certifications">
            <div className="container">
                <motion.div
                    className="cert-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">
                        <FaCertificate className="icon-gradient" /> Certifications
                    </h2>
                    <p className="section-subtitle">Industry-Recognized Credentials</p>
                </motion.div>

                <div className="certifications-grid">
                    {certifications.map((cert, index) => (
                        <motion.a
                            href={cert.link !== '#' ? cert.link : undefined}
                            target={cert.link !== '#' ? "_blank" : undefined}
                            rel={cert.link !== '#' ? "noopener noreferrer" : undefined}
                            className="glass-card cert-card"
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            style={{ textDecoration: 'none', display: 'block', cursor: cert.link !== '#' ? 'pointer' : 'default' }}
                        >
                            <div className="cert-card-header">
                                <FaCertificate className="cert-icon-main" />
                                {cert.link !== '#' && <FaExternalLinkAlt className="cert-icon-link" />}
                            </div>

                            <div className="cert-card-content">
                                <h3 className="cert-title">{cert.title}</h3>
                                <p className="cert-issuer">{cert.issuer}</p>
                            </div>

                            <div className="cert-footer">
                                <span className={cert.status === 'In Progress' ? 'in-progress-badge' : 'verified-badge'}>
                                    {cert.status || 'Verified'}
                                </span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
