import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container, InputAdornment, IconButton } from '@mui/material';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Header from './customerheader'; 
import { useNavigate } from 'react-router-dom';
import backgroundImage from './images/insuranceloginimage.png'; 
import { Link } from 'react-router-dom';


const theme = createTheme({
  palette: {
    primary: {
      main: '#4CAF50', 
    },
    secondary: {
      main: '#F3F3F3', 
    },
  },
});

const StyledContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end', 
  
  backgroundColor: 'white', 
  marginTop:'1px',
  backgroundAttachment: 'local',
  paddingTop:'30px',
  backgroundSize: 'contain',
  backgroundPosition: 'bottom left',
  width: '200%', 
  height: '100vh', 
  minHeight: 'calc(100vh - 64px)',
}));

const StyledImageBox = styled(Box)(({ theme }) => ({
  backgroundImage: `url(${backgroundImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '50%', 
  height: '100vh', 
}));

const StyledLoginBox = styled(Box)(({ theme }) => ({
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 0 20px rgba(0, 0, 0, 0.1)',
  width: '400px',
  position: 'relative',
  margin: '0 auto', 
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginTop: '1rem',
  width: '100%',
}));

const StyledLoginButton = styled(Button)(({ theme }) => ({
  marginTop: '1rem',
  width: '100%',
}));

const LoginPage = () => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleLogin = () => {
    if (userId === 'admin' && password === 'admin') {
      console.log('Logged in successfully');
      navigate('/createpolicy');
    } else {
      
      console.log('Invalid credentials');
      alert('Invalid credentials. Please try again.');
    }
  };

  return (
    <>
      <Header />
      <ThemeProvider theme={theme}>
        <StyledContainer>
          <StyledImageBox />
          <StyledLoginBox>
            <Typography variant="h4" align="center" gutterBottom>
              Login
            </Typography>
            <StyledTextField
              label="User ID"
              variant="outlined"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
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
              color="primary"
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

export default LoginPage;
