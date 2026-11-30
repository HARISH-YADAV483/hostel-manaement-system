import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BACKEND_URL } from '../api';

function Chatroom() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const socketRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    socketRef.current = io(BACKEND_URL || '/', { withCredentials: true });

    socketRef.current.on('chat-message', (data) => {
      setMessages(prev => [...prev, { type: 'user', text: `[${data.time}] ${data.user}: ${data.message}` }]);
    });

    socketRef.current.on('system-message', (data) => {
      setMessages(prev => [...prev, { type: 'system', text: data.message }]);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      socketRef.current.emit('chat-message', input);
      setInput('');
    }
  };

  return (
    <div className="all" style={{ backgroundColor: 'rgba(255,255,255,0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="/chatroom" />

      <div className="chat-container">
        <h2>Group Chat</h2>
        <div id="messages" ref={messagesRef}>
          {messages.map((msg, i) => (
            <div key={i} className={msg.type === 'system' ? 'system-message' : 'user-message'}>
              {msg.text}
            </div>
          ))}
        </div>
        <form id="chat-form" onSubmit={handleSubmit}>
          <input
            id="message-input"
            autoComplete="off"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default Chatroom;
