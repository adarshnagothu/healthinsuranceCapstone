import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { styled } from '@mui/system';
import logo from './images/insurance-logo.jpg';
import { Link } from 'react-router-dom';

const StyledAppBar = styled(AppBar)({
  backgroundColor: 'white',
  height: '65px'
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

const InsuranceHeader = () => {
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
              to="/createpolicy">Create Policy</StyledButton>
          <StyledButton component={Link}
              to="/modifypolicy">Modify Policy</StyledButton>
          <StyledButton component={Link}
              to="/viewpolicies">View Policies</StyledButton>
              <StyledButton component={Link}
              to="/addcovers">Add Covers</StyledButton>
          <StyledButton component={Link}
              to="/notifications">Pending Approval Policies</StyledButton>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default InsuranceHeader;