import React, { useState, useRef, useEffect } from 'react';
import { chatbotEngine } from '../core/nlp/ChatbotEngine';
import { Bot, Send, User, X } from 'lucide-react';
import { usePackets } from '../context/PacketContext';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  intent?: string;
}

export const SocChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'bot', text: 'AegisNet Assistant online. I use NLP intent classification. Ask me about system status, mitigations, or explanations.' }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Get context from app state to pass to chatbot
  const { alerts } = usePackets();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate slight delay for "typing" effect
    setTimeout(() => {
      const response = chatbotEngine.getResponse(userMsg.text, { alerts });
      const botMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        sender: 'bot', 
        text: response.text,
        intent: response.intent
      };
      setMessages(prev => [...prev, botMsg]);
    }, 500);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all flex items-center justify-center z-50 group"
      >
        <Bot size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 h-96 bg-card border border-border shadow-2xl rounded-xl z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-muted px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2">
          <Bot size={18} className="text-primary" />
          <span className="font-bold text-sm">SOC Assistant</span>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
          <X size={16} />
        </button>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/40">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-lg p-3 text-xs flex flex-col gap-1 ${
              msg.sender === 'user' 
                ? 'bg-primary text-primary-foreground rounded-br-none' 
                : 'bg-muted text-foreground border border-border rounded-bl-none'
            }`}>
              <div className="flex items-center gap-1.5 opacity-60 mb-0.5 font-semibold text-[10px] uppercase">
                {msg.sender === 'user' ? <User size={10} /> : <Bot size={10} />}
                {msg.sender}
              </div>
              <p className="leading-relaxed">{msg.text}</p>
              {msg.intent && msg.intent !== 'Unknown' && (
                <span className="mt-1 text-[9px] bg-primary/20 text-primary border border-primary/30 rounded px-1.5 py-0.5 w-fit font-mono">
                  INTENT: {msg.intent}
                </span>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="p-3 bg-muted border-t border-border flex items-center gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-background border border-border rounded text-xs px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button 
          type="submit"
          className="p-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
          disabled={!input.trim()}
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
};
