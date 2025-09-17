import React, { useState, useEffect } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Container } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PersistentDrawerLeft from './customerdashboard';
import axios from 'axios';

const ViewPurchasedPolicies = () => {
  const [policies, setPolicies] = useState([]);
  const customerId = localStorage.getItem('customerId'); 

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const response = await axios.get(`http://localhost:7777/customermodule/allpolicypurchasebycustomer/${customerId}`);
        setPolicies(response.data); 
      } catch (error) {
        console.error('Error fetching policies:', error);
      }
    };

    if (customerId) {
      fetchPolicies();
    }
  }, [customerId]);

  
  const customerName = policies.length > 0 ? policies[0].customer.firstName : '';

  return (
    <>
      <PersistentDrawerLeft />
      <Container maxWidth="lg" sx={{ marginTop: '-10px' }}>
        <br />
        <br />
        {customerName && (
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'black' }} marginLeft={'65rem'}>
              Hi, {customerName}
            </Typography>
          )}
        <Box display="flex" justifyContent="space-between" alignItems="center" >
          <Typography variant="h4" marginLeft={'25rem'} gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
            View Purchased Policies
          </Typography>
          
        </Box>
        {policies.map((policy, index) => (
          <Accordion key={index} sx={{ margin: '10px 0', borderRadius: '8px', boxShadow: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#1976d2' }} />}
              aria-controls={`panel${index + 1}a-content`}
              id={`panel${index + 1}a-header`}
              sx={{ backgroundColor: '#f0f4f8', borderRadius: '8px' }}
            >
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Policy Name: {policy.policyName}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: '#e3f2fd', borderRadius: '8px', padding: '20px' }}>
              <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
                <Typography variant="body1"><strong>Policy Purchase ID:</strong></Typography>
                <Typography variant="body1">{policy.policyPurchaseId}</Typography>
                <Typography variant="body1"><strong>Policy ID:</strong></Typography>
                <Typography variant="body1">{policy.policy.policyId}</Typography>
                <Typography variant="body1"><strong>Customer ID:</strong></Typography>
                <Typography variant="body1">{policy.customer.customerId}</Typography>
                <Typography variant="body1"><strong>Policy Name:</strong></Typography>
                <Typography variant="body1">{policy.policyName}</Typography>
                <Typography variant="body1"><strong>Sum Assured:</strong></Typography>
                <Typography variant="body1">{policy.sumAssured}</Typography>
                <Typography variant="body1"><strong>Policy Premium:</strong></Typography>
                <Typography variant="body1">{policy.premiumAmount}</Typography>
                <Typography variant="body1"><strong>Validity Period:</strong></Typography>
                <Typography variant="body1">{new Date(policy.validityPeriod).toLocaleDateString()}</Typography>
                <Typography variant="body1"><strong>Purchase Date:</strong></Typography>
                <Typography variant="body1">{new Date(policy.purchaseDate).toLocaleDateString()}</Typography>
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </>
  );
};

export default ViewPurchasedPolicies;
