import React from 'react';
import { BsStars } from 'react-icons/bs';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section className="about section" id="about">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <BsStars className="icon-gradient" /> About Me
                </motion.h2>

                <motion.div
                    className="glass-card about-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p>
                        IT Professional with 6+ years of experience designing and implementing enterprise-scale AI/ML solutions, intelligent virtual assistants, workflow automations and software development in logistics, government, and insurance sectors. Proven track record of developing GenAI technologies, Retrieval-Augmented Generation (RAG) pipelines and Chat bots that automate complex inquiries across voice, chat, and digital channels. Deep expertise in Azure Cloud architecture, microservices, and API integration, ensuring seamless data flow between legacy systems and modern AI agents. Committed to strict technical documentation standards, compliance, and governance. Experienced in leading microservices architecture, cloud migrations, and Agile project delivery (SAFe), with a strong record of collaborating with cross-functional teams to unlock actionable insights, ensure data reliability, and optimize operations for enterprise impact.
                    </p>
                    <br />
                    <p>
                        I am primarily looking for an opportunity to bridge the gap between cutting-edge Generative AI research and practical, production-grade business solutions. While I have a strong foundation in data and traditional machine learning, my career focus has shifted passionately toward the transformative potential of Large Language Models (LLMs) and agentic workflows.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
