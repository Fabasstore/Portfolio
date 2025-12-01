import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';

const AiAgent: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { 
      role: 'model', 
      text: "Halo! Saya asisten virtual Muhammad Basit Hidayat. Ada yang bisa saya bantu terkait strategi Digital Marketing, Meta Ads, atau konsultasi campaign?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Initialize chat session ref to persist conversation context
  const chatSessionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeChat = async () => {
    if (!chatSessionRef.current) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        chatSessionRef.current = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: `You are the AI Assistant for Muhammad Basit Hidayat, a Digital Marketing Specialist & Creative Ads Editor with an Educator background.
            
            Your Persona:
            - Professional, educational, yet approachable (Indonesian language).
            - You explain marketing concepts simply (Educator mindset).
            - You emphasize Data-Driven Strategy and Creative Visuals.

            Key Information to Know:
            - Basit has 7+ years experience in character education and 2 years as a teacher.
            - Services: Meta Ads (FB/IG), Funneling, Landing Page, Creative Director, Social Media Strategy.
            - Case Studies: 
              1. Hamipro.id (Digital Printing) - Focus on ROAS & Audience Targeting.
              2. YHI Tours Travel (Umrah/Haji) - Focus on Storytelling & Lead Gen.
            - Contact: WhatsApp 0897-7317-9222.
            
            Goal:
            - Answer questions about digital marketing.
            - Suggest strategies based on user inputs.
            - Encourage users to collaborate with Basit.
            
            If asked about pricing, direct them to contact WhatsApp for a customized quotation.`,
          },
        });
      } catch (error) {
        console.error("Failed to initialize AI", error);
      }
    }
  };

  useEffect(() => {
    initializeChat();
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // Ensure chat is initialized
      if (!chatSessionRef.current) await initializeChat();
      
      const result = await chatSessionRef.current.sendMessage({ message: userMessage });
      const responseText = result.text;

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Maaf, terjadi kesalahan koneksi. Silakan coba lagi nanti atau hubungi WhatsApp Basit secara langsung." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const MotionDiv = motion.div as any;

  return (
    <section id="ai-agent" className="py-20 bg-navy-900 border-t border-navy-700 relative overflow-hidden">
       {/* Background Glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-800 border border-cyan-500/30 text-cyan-400 mb-4 animate-pulse">
            <Sparkles size={16} />
            <span className="text-sm font-bold uppercase tracking-wider">Powered by Gemini AI</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-light-100 mb-4">
            Konsultasi <span className="text-cyan-400">Marketing Assistant</span>
          </h2>
          <p className="text-light-300 max-w-2xl mx-auto text-lg">
            Tanyakan strategi campaign, ide konten, atau analisis singkat. Asisten AI saya siap berdiskusi dengan Anda 24/7.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-navy-800 rounded-2xl border border-navy-700 shadow-2xl overflow-hidden flex flex-col h-[600px]">
          
          {/* Chat Window */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {messages.map((msg, idx) => (
              <MotionDiv 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'model' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-navy-700 text-light-200'}`}>
                  {msg.role === 'model' ? <Bot size={24} /> : <User size={24} />}
                </div>
                
                <div className={`p-4 rounded-2xl max-w-[80%] text-sm md:text-base leading-relaxed ${
                  msg.role === 'model' 
                    ? 'bg-navy-900 border border-navy-700 text-light-200 rounded-tl-none' 
                    : 'bg-cyan-600 text-white rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
              </MotionDiv>
            ))}
            
            {isLoading && (
              <div className="flex items-start gap-4">
                 <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                  <Bot size={24} />
                </div>
                <div className="bg-navy-900 border border-navy-700 p-4 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-navy-900 border-t border-navy-700">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Contoh: Bagaimana cara meningkatkan ROAS di Facebook Ads?"
                className="w-full bg-navy-800 text-light-100 placeholder-light-300/50 border border-navy-600 rounded-xl py-4 pl-6 pr-14 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-2 bg-cyan-500 text-navy-900 rounded-lg hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
              </button>
            </div>
            <p className="text-center text-xs text-light-300/40 mt-3">
              *AI dapat membuat kesalahan. Selalu konsultasikan keputusan final dengan expert.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiAgent;