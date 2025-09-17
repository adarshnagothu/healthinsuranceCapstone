import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { styled } from '@mui/system';
import logo from './images/insurance-logo.jpg'
import { Link } from 'react-router-dom';

const StyledAppBar = styled(AppBar)({
  backgroundColor: 'white',
  height:'65px'
});

const TitleBox = styled(Box)({
  flexGrow: 1,
});

const StyledButton = styled(Button)({
  color: 'black',
});

const Logo = styled('img')({
  height: '65px', 
});

const Header = () => {
  return (
    <StyledAppBar position="static">
      <Toolbar>
        <TitleBox>
        <Link to = "/">
          <Logo src={logo} alt="Logo" />
          /</Link>
        </TitleBox>
        <Box>
          <StyledButton component={Link}
              to="/explorepolicies">Policies</StyledButton>
          <StyledButton  component={Link}
              to="/customerlogin">Login</StyledButton>
          <StyledButton  component={Link}
              to="/agentlogin">Insurance Login</StyledButton>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Header;

