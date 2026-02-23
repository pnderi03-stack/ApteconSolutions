'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
    id: number
    text: string
    sender: 'user' | 'paul'
    timestamp: Date
}

// Simplified knowledge base (only for fallback error messages)
const APTECON_KNOWLEDGE = {
    contact: {
        mainPhone: "+254 700 123 456",
        emailGeneral: "info@apteconsolutions.com",
        whatsapp: "+254 710295218"
    }
}

export default function LiveChat() {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState<Message[]>([])
    const [inputText, setInputText] = useState('')
    const [isTyping, setIsTyping] = useState(false)

    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            text: inputText,
            sender: 'user',
            timestamp: new Date()
        }

        setMessages(prev => [...prev, userMessage])
        const currentInput = inputText
        setInputText('')
        setIsTyping(true)

        try {
            console.log('📤 Sending to API:', currentInput);
            console.log('📝 Conversation History:', messages.slice(-5));

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: currentInput,
                    conversationHistory: messages.slice(-5)
                })
            });

            console.log('📥 API Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ API Error Response:', errorText);
                throw new Error(`API error ${response.status}: ${errorText}`);
            }

            const data = await response.json();
            console.log('✅ API Response data:', data);

            const paulMessage: Message = {
                id: Date.now() + 1,
                text: data.success ? data.response : "Sorry, I couldn't process that.",
                sender: 'paul',
                timestamp: new Date()
            }

            setMessages(prev => [...prev, paulMessage])
        } catch (error) {
            console.error('🔥 Send error:', error);

            // Show detailed error in chat for debugging
            let errorMessageText = `I apologize, I'm having technical difficulties.\n\n`;

            if (error instanceof Error) {
                errorMessageText += `Error: ${error.message}\n\n`;
            }

            errorMessageText += `Please contact us:\n📞 ${APTECON_KNOWLEDGE.contact.mainPhone}\n📧 ${APTECON_KNOWLEDGE.contact.emailGeneral}`;

            const errorMessage: Message = {
                id: Date.now() + 1,
                text: errorMessageText,
                sender: 'paul',
                timestamp: new Date()
            }
            setMessages(prev => [...prev, errorMessage])
        } finally {
            setIsTyping(false)
        }
    }

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 bg-gradient-to-br from-blue-600 to-blue-900 text-white p-6 rounded-full shadow-2xl hover:scale-110 transition-all z-50"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
            </button>
        )
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-900 text-white p-6 rounded-t-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-4xl">
                            🤖
                        </div>
                        <div>
                            <h3 className="font-bold text-2xl">Paul</h3>
                            <p className="text-sm text-blue-100">Aptecon AI Support</p>
                            <p className="text-xs text-blue-200 flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                Online
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 hover:bg-white/20 rounded-xl transition-all"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                    {messages.length === 0 && (
                        <div className="text-center py-12">
                            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-5xl">👋</span>
                            </div>
                            <h4 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Aptecon!</h4>
                            <p className="text-gray-600 text-lg">I'm Paul, your AI architectural assistant</p>
                            <p className="text-gray-500 mt-4">Ask me anything about our services!</p>
                        </div>
                    )}

                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'paul' && (
                                <div className="w-10 h-10 bg-blue-600 rounded-full mr-3 flex items-center justify-center text-xl flex-shrink-0">
                                    🤖
                                </div>
                            )}
                            <div className={`max-w-[70%] rounded-2xl px-5 py-4 ${msg.sender === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-white text-gray-800 border border-gray-200'
                                }`}>
                                <p className="text-base leading-relaxed whitespace-pre-line">{msg.text}</p>
                                <p className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="w-10 h-10 bg-blue-600 rounded-full mr-3 flex items-center justify-center text-xl">
                                🤖
                            </div>
                            <div className="bg-white rounded-2xl px-5 py-4 border border-gray-200">
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-6 bg-white border-t border-gray-200 rounded-b-2xl">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type your message here..."
                            className="flex-1 px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-base"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!inputText.trim()}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 rounded-xl transition-all disabled:cursor-not-allowed font-semibold"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}