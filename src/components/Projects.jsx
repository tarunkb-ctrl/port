import React, { useRef } from 'react';
import { FaGithub, FaExternalLinkAlt, FaLaptopCode, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
    const scrollRef = useRef(null);

    const projects = [
        {
            title: 'Personal Portfolio with RAG Chatbot',
            description: 'Developed a dynamic portfolio using Next.js and Antigravity, integrating a Google Gemini Pro-powered chatbot via N8N. Engineered a RAG pipeline connecting personal files to Supabase vector stores for AI-driven profile query responses.',
            tags: ['Next.js', 'Antigravity', 'Gemini Pro', 'N8N', 'Supabase', 'RAG'],
            links: { github: '#', demo: '#' }
        },
        {
            title: 'AI‑Driven Test Case Generation with RAG',
            description: 'Designed an automated workflow for generating high‑quality test cases from code files using N8N, MCP, and Ollama (gemma3: 27b). Integrated Supabase for data persistence and streamlined distribution via Google Sheets.',
            tags: ['N8N', 'MCP', 'Ollama', 'RAG', 'Supabase', 'Google Sheets'],
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Obesity Levels Prediction',
            description: 'Engineered a machine learning pipeline for estimating obesity levels based on dietary and physiological data. Performed comparative model analysis using SVM, Logistic Regression, and Random Forests.',
            tags: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'Data Science'],
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Exploring School Performance Factors',
            description: 'Used rigorous data cleaning techniques and refined the NYC Student-School survey dataset for analysis. Subsequently, constructed regression models, including backward selection and random forest regression. Through these models, evaluated generalization error and determined the optimal fit for the data.',
            tags: ['Data Analysis', 'Regression Models', 'Random Forest', 'Data Cleaning'],
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Healthcare Resource Allocation Optimization',
            description: 'Leveraged data analytics and visualization techniques and analyzed healthcare resource utilization data, including hospital beds, staffing levels, and medical equipment, to optimize resource allocation and capacity planning. Developed visualizations to identify bottlenecks, inefficiencies, and areas for improvement in healthcare delivery processes.',
            tags: ['Data Analytics', 'Visualization', 'Healthcare', 'Resource Optimization'],
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Plant Disease Detection',
            description: 'Developed an end-to-end machine learning solution for plant disease identification using Convolutional Neural Networks (CNN), enabling automated detection of diseased versus healthy leaf images. Developed deep learning classifiers for accurate image-based plant disease diagnosis, enabling faster data-driven agricultural decisions.',
            tags: ['Machine Learning', 'CNN', 'Deep Learning', 'Image Processing'],
            links: { github: '#', demo: '#' }
        },
        {
            title: 'Library Management System',
            description: 'Implemented CRUD(Create, Read, Update, Delete) operations using Spring Boot Framework, Oracle, and Angular within an Agile development environment. Utilized REST API and Spring Data JPA for efficient data management.',
            tags: ['Spring Boot', 'Angular', 'Oracle', 'REST API', 'Agile'],
            links: { github: '#', demo: '#' }
        }
    ];

    const displayProjects = [...projects, ...projects];

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = 350; // Adjust based on card width + gap
            current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const handleScroll = () => {
        const { current } = scrollRef;
        if (!current) return;

        const cardWidth = 350;
        const gap = 32; // 2rem (approx 32px)
        const singleSetWidth = projects.length * (cardWidth + gap);

        if (current.scrollLeft >= singleSetWidth) {
            current.scrollLeft -= singleSetWidth;
        }
    };


    return (
        <section className="projects section" id="projects">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <FaLaptopCode className="icon-gradient" /> Featured Projects
                </motion.h2>

                <div
                    className="projects-carousel-container"
                >
                    <button className="scroll-btn left" onClick={() => scroll('left')}>
                        <FaChevronLeft />
                    </button>

                    <div
                        className="projects-scroll-area"
                        ref={scrollRef}
                        onScroll={handleScroll}
                    >
                        {displayProjects.map((project, index) => (
                            <motion.div
                                className="glass-card project-card"
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: (index % projects.length) * 0.1 }}
                            >
                                <div className="project-content">
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description">{project.description}</p>
                                    <div className="project-tags">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <button className="scroll-btn right" onClick={() => scroll('right')}>
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Projects;
