import React, { useState } from 'react';
import { Send, User } from 'lucide-react';

const AICheckin = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I\'m your AI Health Assistant. How are you feeling today?' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: 'I understand. Let me help you with that.' }]);
    }, 1000);
  };

  return (
    <div className="p-6 flex flex-col h-[calc(100vh-180px)]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">AI Health Assistant</h2>
      
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto bg-gray-50 rounded-xl p-4 mb-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 mb-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'ai' && <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"><User size={16}/></div>}
            <div className={`max-w-[70%] p-3 rounded-xl ${msg.role === 'ai' ? 'bg-white shadow-sm' : 'bg-[#1E3A8A] text-white'}`}>
              <p>{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 p-3 border rounded-xl focus outline-none focus:border-[#1E3A8A]"
        />
        <button onClick={sendMessage} className="p-3 bg-[#1E3A8A] text-white rounded-xl">
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default AICheckin;
