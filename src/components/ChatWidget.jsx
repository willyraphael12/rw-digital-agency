import React, { useState, useEffect, useRef } from 'react';
import '../../src/ChatWidget.css';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationStep, setConversationStep] = useState('greeting');
  const [leadData, setLeadData] = useState({
    name: '',
    email: '',
    phone: '',
    appointmentDate: '',
    service: ''
  });
  const chatBodyRef = useRef(null);

  const conversationFlow = {
    greeting: {
      message: "Hello! I'm here to help you with your digital marketing needs. What's your name?",
      nextStep: 'name',
    },
    name: {
      message: "Nice to meet you, {name}! What service are you most interested in? (SEO, Social Media, Email Marketing, or General Consultation)",
      nextStep: 'service',
    },
    service: {
      message: "Great choice! To provide you with the best assistance, could you please share your email address?",
      nextStep: 'email',
    },
    email: {
      message: "Perfect! And what's the best phone number to reach you at?",
      nextStep: 'phone',
    },
    phone: {
      message: "Excellent! When would you like to schedule a consultation? Please provide a preferred date (e.g., 'January 15, 2025' or 'Next Monday')",
      nextStep: 'appointment',
    },
    appointment: {
      message: "Perfect! I've collected all your information:\n\n📝 Name: {name}\n📧 Email: {email}\n📞 Phone: {phone}\n🗓️ Preferred Date: {appointmentDate}\n🎯 Service: {service}\n\nOur team will contact you within 24 hours to confirm your appointment. Is there anything else I can help you with today?",
      nextStep: 'complete',
    },
    complete: {
      message: "Thank you for choosing RW Digital Agency! We look forward to helping you grow your business. Have a great day!",
      nextStep: 'complete',
    },
  };

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && showWelcome) {
      // If chat is opening and welcome modal is shown, do nothing here.
      // The hideWelcomeModal function will handle starting the conversation.
    } else if (!isOpen && !showWelcome && messages.length === 0) {
      // If chat is opening and welcome modal is not shown, start conversation immediately.
      addBotMessage(conversationFlow.greeting.message);
      setConversationStep('greeting');
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const closeChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
    setShowWelcome(true); // Reset welcome modal on close
    setMessages([]); // Clear messages on close
    setConversationStep('greeting'); // Reset conversation step
    setLeadData({
      name: '',
      email: '',
      phone: '',
      appointmentDate: '',
      service: '',
    }); // Clear lead data
  };

  const hideWelcomeModal = () => {
    setShowWelcome(false);
    if (messages.length === 0) {
      addBotMessage(conversationFlow.greeting.message);
      setConversationStep('greeting');
    }
  };

  const addBotMessage = (text) => {
    setMessages(prev => [...prev, { text, type: 'bot', time: getCurrentTime() }]);
  };

  const sendMessage = () => {
    const message = inputValue.trim();
    if (message === '') return;

    // Add user message
    setMessages(prev => [...prev, { text: message, type: 'user', time: getCurrentTime() }]);
    setInputValue('');

    // Process the message based on conversation step
    processUserMessage(message);
  };

  const processUserMessage = (message) => {
    // Show typing indicator
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      
      let nextStep = conversationStep;
      let botMessage = '';
      let updatedLeadData = { ...leadData };

      switch (conversationStep) {
        case 'greeting':
          updatedLeadData.name = message;
          nextStep = 'name';
          botMessage = conversationFlow.name.message.replace('{name}', message);
          break;

        case 'name':
          updatedLeadData.service = message;
          nextStep = 'service';
          botMessage = conversationFlow.service.message;
          break;

        case 'service':
          if (isValidEmail(message)) {
            updatedLeadData.email = message;
            nextStep = 'email';
            botMessage = conversationFlow.email.message;
          } else {
            botMessage = "Please provide a valid email address (e.g., yourname@example.com)";
          }
          break;

        case 'email':
          if (isValidPhone(message)) {
            updatedLeadData.phone = message;
            nextStep = 'phone';
            botMessage = conversationFlow.phone.message;
          } else {
            botMessage = "Please provide a valid phone number (e.g., +1-555-123-4567 or 555-123-4567)";
          }
          break;

        case 'phone':
          updatedLeadData.appointmentDate = message;
          nextStep = 'appointment';
          botMessage = conversationFlow.appointment.message
            .replace('{name}', updatedLeadData.name)
            .replace('{email}', updatedLeadData.email)
            .replace('{phone}', updatedLeadData.phone)
            .replace('{appointmentDate}', updatedLeadData.appointmentDate)
            .replace('{service}', updatedLeadData.service);
          break;

        case 'appointment':
        case 'complete':
          botMessage = conversationFlow.complete.message;
          nextStep = 'complete';
          break;

        default:
          botMessage = "I'm here to help you get started with our digital marketing services. Let's begin with your name!";
          nextStep = 'greeting';
      }

      setLeadData(updatedLeadData);
      setConversationStep(nextStep);
      addBotMessage(botMessage);
    }, 1500);
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPhone = (phone) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$|^[\(]?[\d]{3}[\)]?[\s\-]?[\d]{3}[\s\-]?[\d]{4}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    return `${hours}:${minutes}`;
  }

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        className="chat-toggle" 
        onClick={toggleChat}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>

      {/* Chat Widget */}
      {isOpen && (
        <div 
          className={`chat-widget ${isMinimized ? 'minimized' : ''}`}
        >
          {/* Chat Header */}
          <div 
            className="chat-header"
          >
            <h3>Chat with us</h3>
            <div className="controls">
              <button 
                onClick={toggleMinimize}
                className="control-btn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>
              <button 
                onClick={closeChat}
                className="control-btn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Chat Body */}
              <div 
                ref={chatBodyRef}
                className="chat-body"
              >
                {/* Welcome Modal */}
                {showWelcome && (
                  <div 
                    className="welcome-modal"
                  >
                    <img 
                      src="https://placehold.co/120x120" 
                      alt="Friendly chatbot illustration" 
                    />
                    <h2>
                      Welcome to our support chat!
                    </h2>
                    <p>
                      Our virtual assistant is here to help you with any questions you might have. We typically respond within a few minutes.
                    </p>
                    <button 
                      onClick={hideWelcomeModal}
                    >
                      Start Chatting
                    </button>
                  </div>
                )}

                {/* Messages */}
                {messages.map((message, index) => (
                  <div 
                    key={index}
                    className={`message ${message.type === 'user' ? 'user-message' : 'bot-message'}`}
                  >
                    {message.text}
                    <div className="message-time">{message.time}</div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div 
                    className="typing-indicator"
                  >
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div 
                className="chat-input"
              >
                <input 
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                />
                <button 
                  onClick={sendMessage}
                  disabled={inputValue.trim() === ''}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ChatWidget;


