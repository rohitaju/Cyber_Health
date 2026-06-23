import React, { useState } from 'react';
import { Network, Send, User, Bot, FileText, Activity } from 'lucide-react';

function PatientAssistant({ patientId }) {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hello Ravi! I am your AI Health Assistant powered by BioMistral and RAG. I have loaded your medical history, recent lab reports, and prescriptions into my context window. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages([...messages, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate RAG + BioMistral Response
    setTimeout(() => {
      let botResponse = "I've analyzed your vault. Based on your records, everything looks stable.";
      
      if (input.toLowerCase().includes('blood') || input.toLowerCase().includes('report')) {
        botResponse = "I've retrieved your recent 'Blood_Panel_Comprehensive.pdf'. Your HbA1c has dropped to 6.2%, which is a great improvement! Your cholesterol levels are also within normal limits.";
      } else if (input.toLowerCase().includes('medicine') || input.toLowerCase().includes('taking')) {
        botResponse = "You are currently prescribed Metformin (500mg, twice daily) for diabetes management, and Lisinopril (10mg, once daily) for blood pressure. Make sure to take them after meals.";
      }

      setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '600px' }}>
      <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Network size={24} color="var(--accent)" /> AI Health Assistant
      </h3>

      <div style={{ display: 'flex', gap: '2rem', flex: 1 }}>
        {/* Context Sidebar */}
        <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid var(--accent)' }}>
            <h4 style={{ color: 'var(--accent)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Network size={18} /> RAG Context Loaded</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>The AI currently has semantic access to the following documents in your vault:</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px' }}>
                <FileText size={14} color="var(--primary)" /> Blood_Panel_Comprehensive
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px' }}>
                <FileText size={14} color="var(--primary)" /> Cardiology_ECG_Report
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px' }}>
                <Activity size={14} color="var(--primary)" /> Live Vitals (Apple Watch)
              </div>
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map(msg => (
              <div key={msg.id} style={{ display: 'flex', gap: '1rem', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                {msg.sender === 'bot' && (
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                    <Bot size={18} color="white" />
                  </div>
                )}
                
                <div style={{ background: msg.sender === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', borderBottomRightRadius: msg.sender === 'user' ? 0 : '12px', borderBottomLeftRadius: msg.sender === 'bot' ? 0 : '12px' }}>
                  {msg.text}
                </div>

                {msg.sender === 'user' && (
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                    <User size={18} />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', gap: '1rem', alignSelf: 'flex-start' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Bot size={18} color="white" />
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', color: 'var(--text-muted)' }}>
                  Thinking... (Querying vector database)
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="E.g., Explain my blood report..."
              style={{ flex: 1, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px', color: 'white', outline: 'none' }}
            />
            <button className="btn" style={{ background: 'var(--primary)', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={handleSend} disabled={!input.trim()}>
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientAssistant;
