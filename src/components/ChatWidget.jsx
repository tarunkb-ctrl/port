import React, { useState } from 'react';
import { BsChatDotsFill } from 'react-icons/bs';
import { IoMdClose } from 'react-icons/io';
import { motion, AnimatePresence } from 'framer-motion';
import './ChatWidget.css';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="chat-widget-container">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="chat-window glass-card"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    >
                        <div className="chat-header">
                            <h4>Chat with AI</h4>
                            <button onClick={() => setIsOpen(false)}><IoMdClose /></button>
                        </div>
                        <div className="chat-body">
                            <p className="chat-welcome">Hi! How can I help you today?</p>
                        </div>
                        <div className="chat-input">
                            <input type="text" placeholder="Type a message..." />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                className="chat-toggle-btn"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <IoMdClose /> : <BsChatDotsFill />}
            </button>
        </div>
    );
};

export default ChatWidget;
