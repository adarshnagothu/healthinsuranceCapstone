import React, { useEffect, useState } from 'react';
import { Box, TextField, Button, Typography, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Draggable from 'react-draggable';

const ChatBox = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();


  const handleMessageSend = () => {
    if (message.trim() !== '') {
      setChatHistory([...chatHistory, { sender: 'user', text: message }]);
      handleChatResponse(message);
      setMessage('');
    }
  };

  const handleChatResponse = (userMessage) => {
    if (userMessage.toLowerCase().includes('buy a new policy')||userMessage=='1') {
      setChatHistory([
        ...chatHistory,
        { sender: 'assistant', text: 'Redirecting you to the policy purchase page...' },
      ]);
      navigate('/explorepolicies');
    } else if (userMessage.toLowerCase().includes('policy renewal')|| userMessage=='2') {
      setChatHistory([
        ...chatHistory,
        { sender: 'assistant', text: 'Redirecting you to the policy renewal page...' },
      ]);
      navigate('/customerlogin');
    } else {
      setChatHistory([
        ...chatHistory,
        { sender: 'assistant', text: 'I did not understand your request. Please select from the options below:' },
      ]);
      setChatHistory([
        ...chatHistory,
        { sender: 'assistant', text: '1. Buy a new policy' },
        { sender: 'assistant', text: '2. Policy renewal' },
      ]);
    }
  };

  const toggleChatbox = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Box>
      {isOpen && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            width: 400,
            maxHeight: 500,
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ padding: 2, borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Chat with us</Typography>
            <Button onClick={toggleChatbox}>
              <Typography variant="body1">X</Typography>
            </Button>
          </Box>
          <Box sx={{ height: 300, overflowY: 'auto', padding: 2 }}>
            {chatHistory.map((message, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  flexDirection: message.sender === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'center',
                  marginBottom: 1,
                }}
              >
                <Box
                  sx={{
                    backgroundColor: message.sender === 'user' ? '#007bff' : '#f1f1f1',
                    color: message.sender === 'user' ? '#fff' : '#333',
                    padding: 1,
                    borderRadius: '8px',
                    maxWidth: '80%',
                  }}
                >
                  <Typography variant="body1">{message.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ padding: 2, borderTop: '1px solid #ccc' }}>
            <Grid container spacing={2}>
              <Grid item xs={9}>
                <TextField
                  fullWidth
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleMessageSend();
                    }
                  }}
                  placeholder="Type your message..."
                />
              </Grid>
              <Grid item xs={3}>
                <Button variant="contained" color="primary" onClick={handleMessageSend}>
                  Send
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>
      )}
      <Draggable>
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            width: 50,
            height: 50,
            backgroundColor: '#007bff',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            zIndex: 1000,
          }}
          onClick={toggleChatbox}
        >
          <Typography variant="h6" sx={{ color: '#fff' }}>
            ?
          </Typography>
        </Box>
      </Draggable>
    </Box>
  );
};

const Chatbox = () => {
  return (
    <Box>
      
      <ChatBox />
    </Box>
  );
};

export default Chatbox;