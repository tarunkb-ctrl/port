import React, { useState } from 'react';
import { FaBriefcase } from 'react-icons/fa';
import { MdKeyboardArrowDown, MdKeyboardArrowUp, MdLocationOn, MdCalendarToday } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import './Experience.css';

const ExperienceItem = ({ role, company, location, date, details, isOpen, onClick }) => {
    return (
        <div className={`experience-item ${isOpen ? 'open' : ''}`}>
            <div className="timeline-dot"></div>
            <div className="glass-card experience-card" onClick={onClick}>
                <div className="experience-header">
                    <div>
                        <h3 className="role-title">{role}</h3>
                        <h4 className="company-name">{company}</h4>
                    </div>
                    <div className="toggle-icon">
                        {isOpen ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
                    </div>
                </div>

                <div className="experience-meta">
                    <span className="meta-item"><MdLocationOn /> {location}</span>
                    <span className="meta-item"><MdCalendarToday /> {date}</span>
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="experience-details"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ul>
                                {details.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>

                {!isOpen && <p className="click-hint">Click to expand details</p>}
            </div>
        </div>
    );
};

const Experience = () => {
    const [openIndex, setOpenIndex] = useState(-1);

    const experiences = [
        {
            role: 'Gen AI Engineer',
            company: 'CSX',
            location: 'Remote',
            date: 'Jul 2025 – Present',
            details: [
                'Worked in development of "Chessie" a stateful multi-agent assistant for ShipCSX, utilizing LangChain and LangGraph to replace legacy chatbot logic with dynamic, graph-based workflows.',
                'Engineered a Supervisor Agent using Azure OpenAI (GPT-4) to classify complex user intents and intelligently route state between Operations, Policy, and Support sub-agents.',
                'Implemented Agentic Tool Use via Azure OpenAI Function Calling, enabling the AI to autonomously generate JSON payloads and query backend systems for real-time tracking.',
                'Leveraged Azure Machine Learning Studio for prompt engineering, model evaluation, and managing the lifecycle of LLM workflows to ensure consistent agent performance.',
                'Built a scalable RAG pipeline by integrating Azure AI Document Intelligence to accurately parse and chunk complex PDF safety manuals and policy guidelines.',
                'Deployed PostgreSQL with PGVector as the vector store, optimizing high-dimensional embedding search for sub-second retrieval of enterprise knowledge.',
                'Orchestrated data ingestion pipelines using Azure Data Factory, automating the flow of unstructured documents from Azure Data Lake into the vector database.'
            ]
        },
        {
            role: 'Senior Software Analyst',
            company: 'New York State Education Department',
            location: 'Albany, New York',
            date: 'Aug 2023 – May 2025',
            details: [
                'Engineered state-wide educational recommendation system leveraging historical student data, PyTorch deep learning models, and longitudinal datasets.',
                'Engineered scalable data pipelines using Python (Pandas, NumPy) and Snowflake, processing large-scale longitudinal datasets for validation and feature engineering.',
                'Created interactive business intelligence solutions using Tableau and IBM Cognos Analytics to visualize personalized recommendations and performance insights.',
                'Exposed model outputs and recommendations through secure REST APIs for district and parent portals with RBAC and token‑based access.',
                'Established API versioning and backward‑compatible contracts to avoid breaking changes for BI/reporting consumers.',
                'Collaborated with cross-functional teams to integrate predictive analytics with Snowflake-backed BI platforms.',
                'Proactively identified and addressed data quality issues within systems.'
            ]
        },
        {
            role: 'Senior Software Engineer',
            company: 'Capgemini Technology Services',
            location: 'Hyderabad, India',
            date: 'Oct 2020 – Jun 2022',
            details: [
                'Engineered business-critical backend microservices using Java J2EE and Spring Boot to streamline claims processing workflows.',
                'Led end-to-end cloud data platform migration to Azure, architecting scalable microservices and orchestrating deployments using Kubernetes and Docker.',
                'Containerized services and operated on Kubernetes with readiness/liveness probes, tuned resources to improve throughput.',
                'Integrated centralized logging and dashboards to accelerate incident triage and release validation.',
                'Automated CI/CD pipelines in Azure DevOps and Jenkins, standardizing multi-environment releases.',
                'Managed defect tracking and data quality assurance via Azure Boards.'
            ]
        },
        {
            role: 'Developer Trainee',
            company: 'Capgemini Technology Services',
            location: 'Hyderabad, India',
            date: 'Jan 2019 – Oct 2020',
            details: [
                'Completed intensive software development bootcamp with hands-on training in Agile, Waterfall, and Scrum methodologies.',
                'Implemented scalable code-based solutions to enhance system functionality, performance optimization, and user experience.'
            ]
        }
    ];

    return (
        <section className="experience section" id="experience">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">
                        <FaBriefcase className="icon-gradient" /> Experience
                    </h2>
                    <p className="section-subtitle">6+ Years of Professional Excellence</p>
                </motion.div>

                <div className="timeline">
                    <div className="timeline-line"></div>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`experience-item-wrapper ${index % 2 === 0 ? 'left' : 'right'}`}
                            style={{ width: '100%', display: 'flex' }}
                        >
                            <ExperienceItem
                                {...exp}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
