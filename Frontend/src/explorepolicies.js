import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Chip, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import Header from './customerheader';
import axios from 'axios';


const InsurancePolicyCard = ({ policy, allCovers }) => {
  const [selectedCovers, setSelectedCovers] = useState([]);

  const handleCoverSelection = (cover) => {
    if (selectedCovers.includes(cover)) {
      setSelectedCovers(selectedCovers.filter((c) => c !== cover));
    } else {
      setSelectedCovers([...selectedCovers, cover]);
    }
  };

  const totalAmount = policy.premiumAmount + selectedCovers.reduce((total, cover) => total + cover.price, 0);

  return (
    <Card
      sx={{
        width: 450,
        height: 470,
        margin: 'auto',
        marginBottom: 8,
        marginTop: 8,
        border: '2px solid #ccc',
        borderRadius: '8px',
      }}
    >
      <CardContent sx={{ padding: 3 }}>
        <Typography variant="h5" component="div" gutterBottom>
          {policy.policyName}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ marginBottom: 1 }}>
          Sum Assured: ₹{policy.sumAssured}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ marginBottom: 1 }}>
          Policy Premium: ₹{policy.premiumAmount} per month
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ marginBottom: 1 }}>
          Validity Period: {policy.validityPeriod}
        </Typography>
        <Typography variant="h6" component="div" sx={{ marginBottom: 1 }}>
          Add on Covers:
        </Typography>
        <div>
          {allCovers.map((cover, index) => {
            const isIncluded = policy.covers.some((policyCover) => policyCover.coverName === cover.coverName);
            return (
              <Chip
                key={index}
                label={`${cover.coverName} - ₹${cover.price}`}
                variant={selectedCovers.includes(cover) ? 'filled' : 'outlined'}
                color={selectedCovers.includes(cover) ? 'primary' : 'default'}
                onClick={() => handleCoverSelection(cover)}
                disabled={isIncluded} 
                sx={{ margin: 0.5 }}
              />
            );
          })}
        </div>
        <Typography variant="h6" component="div" sx={{ marginTop: 2 }}>
          Total Amount: ₹{totalAmount}
        </Typography>
        <Button
          component={Link}
          to={`/policypurchase/${policy.policyId}`}
          variant="contained"
          color="primary"
          sx={{ width: '100%', marginTop: 2 }}
        >
          Buy Now
        </Button>
      </CardContent>
    </Card>
  );
};


const InsurancePolicyList = () => {
  const [policies, setPolicies] = useState([]);
  const [covers, setCovers] = useState([]);

  useEffect(() => {
    
    axios.get('http://localhost:7777/insurancemodule/allpolicies')
      .then(response => setPolicies(response.data))
      .catch(error => console.error('Error fetching policies:', error));

    
    axios.get('http://localhost:7777/insurancemodule/allcovers')
      .then(response => {
        console.log('Covers:', response.data);
        
        const coversWithPrices = response.data.map(cover => ({
          ...cover,
          price: Math.floor(Math.random() * 1000) + 500, 
        }));
        setCovers(coversWithPrices);
      })
      .catch(error => console.error('Error fetching covers:', error));
  }, []);

  return (
    <>
      <Header />
      <Grid container spacing={8} sx={{ justifyContent: 'center' }}>
        {policies.map((policy, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <InsurancePolicyCard
              policy={policy}
              allCovers={covers}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default InsurancePolicyList;