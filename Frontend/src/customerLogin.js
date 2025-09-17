import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container, InputAdornment, IconButton } from '@mui/material';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useNavigate } from 'react-router-dom';
import Header from './customerheader';
import backgroundImage from './images/background.png'; 
import axios from 'axios';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', 
    },
    secondary: {
      main: '#F3F3F3', 
    },
  },
});

const StyledContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
  minHeight: '100vh',
  backgroundImage: `url(${backgroundImage})`,
  backgroundSize: '55%', 
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'left center',
  padding: theme.spacing(2),
}));

const StyledLoginBox = styled(Box)(({ theme }) => ({
  backgroundColor: 'white',
  padding: theme.spacing(4),
  borderRadius: '8px',
  boxShadow: '0 0 20px rgba(0, 0, 0, 0.1)',
  width: '100%',
  maxWidth: '400px',
  marginLeft: theme.spacing(12),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginTop: theme.spacing(2),
  width: '100%',
}));

const StyledLoginButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  width: '100%',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
  },
}));

const CustomerLoginPage = () => {
  const [customerId, setCustomerId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:7777/insurancemodule/login', {
        customerId: customerId,
        password: password,
      });

      if (response.data.token) {
        console.log('Logged in successfully');
        
        localStorage.setItem('customerId', customerId); 
        localStorage.setItem('token', response.data.token); 
        navigate('/homepagevideo'); 
      } else {
        console.log('Invalid credentials');
        alert('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <>
      <Header />
      <ThemeProvider theme={theme}>
        <StyledContainer>
          <StyledLoginBox>
            <Typography variant="h4" align="center" gutterBottom>
              Login
            </Typography>
            <StyledTextField
              label="Customer ID"
              variant="outlined"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountCircleIcon />
                  </InputAdornment>
                ),
              }}
            />
            <StyledTextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                    >
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <StyledLoginButton 
              variant="contained"
              onClick={handleLogin}
            >
              Login
            </StyledLoginButton>
          </StyledLoginBox>
        </StyledContainer>
      </ThemeProvider>
    </>
  );
};

export default CustomerLoginPage;
