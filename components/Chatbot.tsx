import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { ChatbotIcon, CloseIcon, SendIcon } from './Icons';

interface Message {
    role: 'user' | 'model';
    text: string;
}

const portfolioContext = `
You are a helpful AI assistant for Parul Kumar's portfolio website. 
Answer questions about Parul's skills, experience, and education based on the following information. 
Be friendly, professional, and concise. If you don't know the answer, say you can't find that information but Parul can be contacted for more details.

**Parul Kumar: Law Graduate in Cyber Law & AI Governance**

**Objective:** Seeking a position in legal policy development and governance in technology law and cybercrime prevention.

**Education:**
- **L.L.M (Cyber Law & Cyber Crime Investigation)** from National Forensic Science University, Gandhinagar (2025-2026). Specialized in digital forensics and cybercrime investigation.
- **B.A.L.L.B (Hons.)** from Institute of Law, Kurukshetra University (2020-2025). Focused on emerging technology law.

**Key Skills:**
- **Legal:** Cyber Crime Investigation, Legal Research & Writing, Public Speaking, AI Prompt Engineering.
- **Technical:** MS Office, Canva, HTML/CSS/JS basics, GitHub, AWS, OSINT Frameworks, Kali Linux, Ubuntu, Parrot OS.
- **Soft Skills:** Teamwork, Collaboration, Active Listening, Analytical Thinking.

**Featured Project: NyAI Legal-AI Systems**
- An in-progress project on AI-driven legal automation for cheque bounce cases.
- **Roles:** AI-Driven Legal Automation, Predictive Case Modeling, Document Annotation, Knowledge Base Integration.

**Professional Experience:**
- **Legal Intern** at Advocate B.D. Mishra | District & Session Court, Jhajjar (June 2022).
- Responsibilities: Researched legal precedents on cyber fraud and observed over 10 courtroom sessions.

**Areas of Expertise in Cyber Law:**
- Cyberharassment & Doxing
- Deepfakes & Synthetic Media
- Copyright Infringement
- Online Child Safety & Exploitation
- Online Defamation

---
**General Knowledge Base**
You can also answer general questions about the following topics:

*   **Cybersecurity Fundamentals:**
    *   **Malware:** Malicious software (viruses, ransomware) designed to harm computer systems.
    *   **Phishing:** Fraudulent attempts, usually via email, to steal sensitive data like passwords or credit card numbers.
    *   **Encryption:** The process of converting data into a code to prevent unauthorized access.

*   **Key Tech & Cyber Concepts:**
    *   **Bitcoin & Blockchain:** Bitcoin is a cryptocurrency. Blockchain is the decentralized, distributed ledger technology that underlies it, providing a secure and transparent way to record transactions. Its legality in India is complex; it's not illegal to hold, but it's not legal tender and is largely unregulated.
    *   **Internet of Things (IoT):** A network of physical devices embedded with sensors and software to connect and exchange data over the internet.
    *   **Dark Web:** A part of the internet that isn't indexed by search engines and requires special software like Tor to access. It's often associated with anonymity and illegal activities.

*   **Indian Cyber Law Overview:**
    *   **Information Technology (IT) Act, 2000:** The primary law in India dealing with cybercrime and electronic commerce. It provides legal recognition for electronic transactions and aims to prevent cybercrimes.
    *   **Digital Personal Data Protection (DPDP) Act, 2023:** India's comprehensive data privacy law. It governs the processing of digital personal data and outlines the rights of individuals and the obligations of data fiduciaries.
`;

const initialMessages: Message[] = [
    { role: 'model', text: "Hello! I'm Parul's AI assistant. How can I help you learn more about their portfolio?" }
];

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>(() => {
        try {
            const savedMessages = localStorage.getItem('chatHistory');
            return savedMessages ? JSON.parse(savedMessages) : initialMessages;
        } catch (error) {
            console.error("Could not parse chat history from localStorage", error);
            return initialMessages;
        }
    });
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages, isLoading]);
    
    useEffect(() => {
        try {
            localStorage.setItem('chatHistory', JSON.stringify(messages));
        } catch (error) {
            console.error("Could not save chat history to localStorage", error);
        }
    }, [messages]);


    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            if (!chatRef.current) {
                // IMPORTANT: For local testing, replace process.env.API_KEY with your actual Gemini API key string.
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                chatRef.current = ai.chats.create({ 
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: portfolioContext,
                    }
                });
            }

            const stream = await chatRef.current.sendMessageStream({ message: userMessage.text });
            
            let modelResponse = '';
            setMessages(prev => [...prev, { role: 'model', text: '' }]);

            for await (const chunk of stream) {
                modelResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = modelResponse;
                    return newMessages;
                });
            }
        } catch (error) {
            console.error('Error sending message to Gemini:', error);
            setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <style>{`
                @keyframes slideInLeft {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-slide-in-left { animation: slideInLeft 0.3s ease-out forwards; }
                .animate-slide-in-right { animation: slideInRight 0.3s ease-out forwards; }

                .typing-indicator span {
                    height: 8px;
                    width: 8px;
                    background-color: #f3e9d2;
                    border-radius: 50%;
                    display: inline-block;
                    animation: bounce 1.4s infinite ease-in-out both;
                }
                .typing-indicator span:nth-of-type(1) { animation-delay: -0.32s; }
                .typing-indicator span:nth-of-type(2) { animation-delay: -0.16s; }
                @keyframes bounce {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1.0); }
                }
            `}</style>
            <div className={`fixed bottom-8 right-8 z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'scale-0' : 'scale-100'}`}>
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 bg-[#e5987e] rounded-full text-[#1a2e2e] flex items-center justify-center shadow-lg hover:bg-opacity-90 transform hover:scale-110 transition-all"
                    aria-label="Open chat"
                >
                    <ChatbotIcon className="w-8 h-8" />
                </button>
            </div>

            <div className={`fixed bottom-0 right-0 md:bottom-8 md:right-8 z-50 w-full h-full md:w-[400px] md:h-[600px] bg-[#142424] border-t-2 md:border-2 border-[#f3e9d2]/30 rounded-none md:rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-in-out origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-[#f3e9d2]/20 flex-shrink-0">
                    <h3 className="font-serif text-xl font-bold text-[#e5987e]">AI Assistant</h3>
                    <button onClick={() => setIsOpen(false)} className="text-[#f3e9d2]/70 hover:text-[#e5987e]">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto">
                    <div className="flex flex-col space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-end ${msg.role === 'user' ? 'justify-end animate-slide-in-right' : 'justify-start animate-slide-in-left'}`}>
                                <div className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-[#e5987e] text-[#1a2e2e]' : 'bg-[#1a2e2e] text-[#f3e9d2]'}`}>
                                    {msg.text ? (
                                        <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></p>
                                    ) : (
                                        <div className="typing-indicator"><span></span><span></span><span></span></div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isLoading && messages[messages.length -1]?.role !== 'model' && (
                             <div className="flex justify-start animate-slide-in-left">
                                <div className="max-w-[80%] p-3 rounded-lg bg-[#1a2e2e] text-[#f3e9d2]">
                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-[#f3e9d2]/20 flex-shrink-0">
                    <form onSubmit={handleSend} className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about my skills..."
                            className="w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-2 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e] placeholder:text-[#f3e9d2]/50"
                            disabled={isLoading}
                        />
                        <button type="submit" className="p-3 bg-[#e5987e] text-[#1a2e2e] rounded-full disabled:bg-opacity-50" disabled={isLoading || !input.trim()}>
                            <SendIcon className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Chatbot;