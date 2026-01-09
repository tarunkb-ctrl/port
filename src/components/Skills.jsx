import React from 'react';
import { FaCode, FaCloud, FaDatabase, FaServer, FaTools, FaBrain, FaProjectDiagram, FaRocket } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Languages & Tech',
            icon: <FaCode />,
            skills: ['Python', 'SQL', 'Java', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Go', 'HTML/CSS'],
            color: '#22d3ee'
        },
        {
            title: 'AI & LLM',
            icon: <FaBrain />,
            skills: ['OpenAI', 'LangChain', 'AWS Bedrock', 'RAG', 'Hugging Face', 'Generative AI', 'Transformers'],
            color: '#ec4899'
        },
        {
            title: 'Cloud & DevOps',
            icon: <FaCloud />,
            skills: ['Azure', 'AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Serverless'],
            color: '#a855f7'
        },
        {
            title: 'Data & Databases',
            icon: <FaDatabase />,
            skills: ['Databricks', 'Spark', 'Snowflake', 'PostgreSQL', 'MongoDB', 'Kafka', 'Power BI', 'Tableau'],
            color: '#f472b6'
        },
        {
            title: 'API & Microservices',
            icon: <FaServer />,
            skills: ['RESTful APIs', 'GraphQL', 'FastAPI', 'Spring Boot', 'Microservices', 'OAuth2', 'API Gateway'],
            color: '#818cf8'
        },
        {
            title: 'Tools & Platforms',
            icon: <FaTools />,
            skills: ['Git', 'JIRA', 'Postman', 'N8N', 'Zapier', 'Cursor', 'Firebase'],
            color: '#34d399'
        }
    ];

    return (
        <section className="skills section" id="skills">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Technical Skills
                </motion.h2>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            className="glass-card skill-card"
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                            <div className="skill-header">
                                <div className="skill-icon" style={{ color: category.color }}>
                                    {category.icon}
                                </div>
                                <h3 className="skill-title">{category.title}</h3>
                            </div>
                            <div className="skill-tags">
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
