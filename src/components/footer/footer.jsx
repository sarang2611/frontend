import React from 'react';
import CopyRight from './copyright';
import GeminiChat from '../chatbot/GeminiChat';
import './footer.css';
import { PiChatCircleDuotone } from "react-icons/pi";
import { useState } from 'react';
function Footer() {
    const [showChat, setShowChat] = useState(false);
    const toggleChat = () => {
        setShowChat(!showChat);
    };
    return (
        <>
            <footer>
                {/* Newsletter Section */}
                <div>
                    <h1>Newsletter</h1>
                    <p>Stay tuned with us!</p>
                    <input type='text' placeholder='Enter your email' />
                    <button>Submit</button>
                </div>

                {/* Wellness Section */}
                <div>
                    <h1>Your Journey To Wellness</h1>
                    <p>We aim to partner with our customers on each of their unique wellness journeys...</p>
                    <button>Learn more</button>
                </div>

                {/* Contact Section */}
                <div>
                    <h1>Contact Us</h1>
                    <div>
                        <p><span><i className="fa fa-map-marker"></i></span> Whitefield, EPIP-Phase2, Bangalore</p>
                        <p><span><i className="fa fa-phone"></i></span> +91 9607833865, 8329419578</p>
                        <p><span><i className="fa fa-envelope"></i></span> Shopme24@gmail.com</p>
                    </div>
                    <p>
                        <span><i className="fa fa-facebook"></i></span>
                        <a href ="https://www.twitter.com"></a>
                        <span><i className="fa fa-instagram"></i></span>
                        <span><i className="fa fa-youtube"></i></span>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                        <span><i className="fa fa-linkedin"></i></span></a>
                    </p>
                </div>

                {/* Chatbot Section */}
                
<div className="chatbot-toggle">
                    <button className="chatbot-icon" onClick={toggleChat}>
                        <PiChatCircleDuotone />
                        <span>Chat with Us</span>
                    </button>
                    
                    {showChat && (
                        <div className="chatbot-popup">
                            <GeminiChat />
                        </div>
                    )}
                    </div>
            </footer>
            <CopyRight />
        </>
    );
}

export default Footer;

