import React, { useState, useEffect } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Container, Chip } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InsuranceHeader from './insuranceheader';

const ViewPolicy = () => {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const response = await fetch('http://localhost:7777/insurancemodule/allpolicies');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setPolicies(data);
      } catch (error) {
        console.error('Error fetching policies:', error);
      }
    };

    fetchPolicies();
  }, []);

  return (
    <>
      <InsuranceHeader />
      <Container maxWidth="lg" sx={{ marginTop: '50px' }}>
        <br />
        <br />
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          View Policies
        </Typography>
        {policies.map((policy, index) => (
          <Accordion key={index} sx={{ margin: '10px 0', borderRadius: '8px', boxShadow: 3 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#1976d2' }} />}
              aria-controls={`panel${index + 1}a-content`}
              id={`panel${index + 1}a-header`}
              sx={{ backgroundColor: '#f0f4f8', borderRadius: '8px' }}
            >
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {policy.policyName}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: '#e3f2fd', borderRadius: '8px', padding: '20px' }}>
              <Box display="grid" gridTemplateColumns="1fr 1fr" gap={1}> {/* Changed gap to 1 for less space */}
                <Typography variant="body1"><strong>Policy Id:</strong></Typography>
                <Typography variant="body1">{policy.policyId}</Typography>
                <Typography variant="body1"><strong>Premium Amount:</strong></Typography>
                <Typography variant="body1">{policy.premiumAmount}</Typography>
                <Typography variant="body1"><strong>Validity Period:</strong></Typography>
                <Typography variant="body1">{new Date(policy.validityPeriod).toLocaleDateString()}</Typography>
                <Typography variant="body1"><strong>Sum Assured:</strong></Typography>
                <Typography variant="body1">{policy.sumAssured}</Typography>
                <Typography variant="body1"><strong>Covers:</strong></Typography>
                <Box>
                  {policy.covers.map((cover, coverIndex) => (
                    <Chip
                      key={coverIndex}
                      label={typeof cover === 'string' ? cover : cover.coverName}
                      color="primary"
                      variant="outlined"
                      sx={{ marginRight: '8px' }}
                    />
                  ))}
                </Box>
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </>
  );
};

export default ViewPolicy;