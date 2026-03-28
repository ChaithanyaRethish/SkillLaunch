import React, { useState } from 'react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function Chatbot() {
  const { user } = useAuth();  // ← get logged in user
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
  { role: 'bot', text: '👋 Hi! I am your SkillLaunch Assistant. Ask me anything about placements, coding, or study materials!' }
]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // ← if not logged in, render nothing
  if (!user) return null;

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await API.post('/chat', { message: input });
      setMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, something went wrong.' }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
      {open && (
        <div style={{ width: 320, height: 420, background: '#fff', border: '1px solid #ccc', borderRadius: 12, display: 'flex', flexDirection: 'column', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
          <div style={{ background: '#1e3a5f', color: '#fff', padding: '10px 16px', borderRadius: '12px 12px 0 0', fontWeight: 'bold' }}>SkillLaunch Assistant</div>
          <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? '#1e3a5f' : '#f1f5f9', color: m.role === 'user' ? '#fff' : '#000', padding: '8px 12px', borderRadius: 10, maxWidth: '80%' }}>
                {m.text}
              </div>
            ))}
            {loading && <div style={{ alignSelf: 'flex-start', color: '#888' }}>Typing...</div>}
          </div>
          <div style={{ display: 'flex', borderTop: '1px solid #eee', padding: 8, gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Ask something..." style={{ flex: 1, padding: '6px 10px', borderRadius: 8, border: '1px solid #ccc' }} />
            <button onClick={sendMessage} style={{ background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 14px', cursor: 'pointer' }}>Send</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)} style={{ background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: '50%', width: 52, height: 52, fontSize: 22, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', float: 'right', marginTop: 8 }}>
        {open ? '✕' : '💬'}
      </button>
    </div>
  );
}