import React, { useState, useEffect } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Button, Grid, Box, TextField, Snackbar } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from '@mui/system';
import InsuranceHeader from './insuranceheader';
import axios from 'axios';

const NotificationAccordion = styled(Accordion)(({ theme, isNew }) => ({
  backgroundColor: isNew ? '#87CEEB' : '#f5f5f5',
  border: isNew ? '2px solid #000' : '1px solid #ddd',
  transition: 'background-color 0.3s, border 0.3s',
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
  marginBottom: '1rem',
  width: '100%',
}));

const NotificationSummary = styled(AccordionSummary)({
  padding: '0 16px',
  height: '56px',
  minHeight: '56px',
  '& .MuiAccordionSummary-content': {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

const NotificationButton = styled(Button)({
  margin: '0 0.5rem',
});

const FieldTypography = styled(Typography)({
  marginBottom: '1rem', // Add spacing between fields
});

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchStatus, setSearchStatus] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await axios.get('http://localhost:7777/customermodule/allpolicypurchase');
        const notificationsData = response.data;

        const storedNotifications = notificationsData.map((notification) => {
          const isOpened = localStorage.getItem(`notification_${notification.policyPurchaseId}`);
          return {
            ...notification,
            isNew: !isOpened,
          };
        });
        setNotifications(storedNotifications);
        setFilteredNotifications(storedNotifications); // Initialize filtered notifications
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchNotifications();
  }, []);

  const handleAccordionChange = (id) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.policyPurchaseId === id ? { ...notification, isNew: false } : notification
      )
    );

    localStorage.setItem(`notification_${id}`, 'opened');
  };

  const handleApprove = async (policyPur) => {
    setLoading(true);
    policyPur.status = "Approved"; // Update status locally
    try {
      await axios.put('http://localhost:7777/insurancemodule/updatepolicypurchase', policyPur);
      setOpenSnackbar(true); // Show success message
      // Fetch updated notifications after approval
      const response = await axios.get('http://localhost:7777/customermodule/allpolicypurchase');
      const updatedNotifications = response.data.map((notification) => {
        const isOpened = localStorage.getItem(`notification_${notification.policyPurchaseId}`);
        return {
          ...notification,
          isNew: !isOpened,
        };
      });
      setNotifications(updatedNotifications); // Refresh notifications after approval
      setFilteredNotifications(updatedNotifications); // Refresh filtered notifications
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDeny = async (policyPur) => {
    policyPur.status = "Denied"; // Update status locally
    try {
      await axios.put('http://localhost:7777/insurancemodule/denypolicypurchase', policyPur);
      // Fetch updated notifications after denial
      const response = await axios.get('http://localhost:7777/customermodule/allpolicypurchase');
      const updatedNotifications = response.data.map((notification) => {
        const isOpened = localStorage.getItem(`notification_${notification.policyPurchaseId}`);
        return {
          ...notification,
          isNew: !isOpened,
        };
      });
      setNotifications(updatedNotifications); // Refresh notifications after denial
      setFilteredNotifications(updatedNotifications); // Refresh filtered notifications
    } catch (e) {
      console.log(e);
    }
  };

  const handleSearch = () => {
    const filtered = notifications.filter(notification => 
      notification.status && notification.status.toLowerCase().includes(searchStatus.toLowerCase())
    );
    setFilteredNotifications(filtered);
  };

  return (
    <>
      <InsuranceHeader />
      <Box padding={2} display="flex" justifyContent="flex-end" alignItems="center">
        <Box marginRight={2}>
          <TextField
            label="Search by Status"
            variant="outlined"
            value={searchStatus}
            onChange={(e) => setSearchStatus(e.target.value)}
            sx={{ width: '300px' }}
          />
        </Box>
        <Button variant="contained" color="primary" onClick={handleSearch}>
          Search
        </Button>
      </Box>
      <Box padding={2}>
        {filteredNotifications.length === 0 ? (
          <Typography>No records found</Typography>
        ) : (
          filteredNotifications.map((notification) => (
            <NotificationAccordion
              key={notification.policyPurchaseId}
              isNew={notification.isNew}
              onChange={() => handleAccordionChange(notification.policyPurchaseId)}
            >
              <NotificationSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${notification.policyPurchaseId}-content`}
                id={`panel${notification.policyPurchaseId}-header`}
              >
                <Typography>{`${notification.customer.firstName} ${notification.customer.lastName}`}</Typography>
              </NotificationSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <FieldTypography><strong>Email:</strong> {notification.customer.email}</FieldTypography>
                    <FieldTypography><strong>Phone Number:</strong> {notification.customer.phNum}</FieldTypography>
                    <FieldTypography><strong>Aadhar:</strong> {notification.customer.aadharNum}</FieldTypography>
                    <FieldTypography><strong>PAN Number:</strong> {notification.customer.panNo}</FieldTypography>
                    <FieldTypography><strong>Address:</strong> {notification.customer.address}</FieldTypography>
                  </Grid>
                  <Grid item xs={6}>
                    <FieldTypography><strong>Policy Purchase ID:</strong> {notification.policyPurchaseId}</FieldTypography>
                    <FieldTypography><strong>Customer ID:</strong> {notification.customer.customerId}</FieldTypography>
                    <FieldTypography><strong>Policy ID:</strong> {notification.policy.policyId}</FieldTypography>
                    <FieldTypography><strong>Sum Assured:</strong> {notification.sumAssured}</FieldTypography>
                    <FieldTypography><strong>Premium Amount:</strong> {notification.premiumAmount}</FieldTypography>
                    <FieldTypography><strong>Validity Period:</strong> {notification.validityPeriod}</FieldTypography>
                    <FieldTypography><strong>Purchase Date:</strong> {notification.purchaseDate}</FieldTypography>
                    <FieldTypography><strong>Status:</strong> {notification.status}</FieldTypography>
                  </Grid>
                </Grid>
                <Box marginTop={2} display="flex" justifyContent="center">
                  <NotificationButton 
                    variant="contained" 
                    color="success" 
                    onClick={() => handleApprove(notification)} 
                    disabled={notification.status !== 'Applied'} 
                  >
                    Approve
                  </NotificationButton>
                  <NotificationButton 
                    variant="contained" 
                    color="error" 
                    onClick={() => handleDeny(notification)} 
                    disabled={notification.status === 'Approved' || notification.status === 'Denied'} 
                  >
                    Deny
                  </NotificationButton>
                </Box>
              </AccordionDetails>
            </NotificationAccordion>
          ))
        )}
      </Box>

      
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        message="Approved successfully!"
      />
    </>
  );
};

export default Notifications;