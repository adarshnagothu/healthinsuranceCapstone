import React, { useState } from 'react';
import { FormControl, Button, TextField, Grid, Typography, Snackbar, Alert } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import PersistentDrawerLeft from './customerdashboard';
import axios from 'axios';

const RenewalForm = () => {
  const [policyPurchaseId, setPolicyPurchaseId] = useState('');
  const [policyName, setPolicyName] = useState('');
  const [sumAssured, setSumAssured] = useState('');
  const [premiumAmount, setPremium] = useState('');
  const [renewalPeriod, setRenewalPeriod] = useState(null);
  const [renewalAmount, setRenewalAmount] = useState('');
  const [policyIdError, setPolicyIdError] = useState('');
  const [renewalAmountError, setRenewalAmountError] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false); 

  const handleSearch = async () => {
    if (policyPurchaseId.trim() === '') {
      setPolicyIdError('Policy Purchase ID cannot be blank');
      return;
    }

    try {
      const response = await axios.get(`http://localhost:7777/customermodule/getpolicypurchase/${policyPurchaseId}`);
      const policyData = response.data;

      setPolicyName(policyData.policyName);
      setSumAssured(policyData.sumAssured);
      setPremium(policyData.premiumAmount);
      setPolicyIdError('');
    } catch (error) {
      console.error('Error fetching policy details:', error);
      setPolicyIdError('Failed to fetch policy details. Please check the Policy Purchase ID.');
    }
  };

  const handleRenewal = async () => {
    let error = false;

    if (policyPurchaseId.trim() === '') {
      setPolicyIdError('Policy Purchase ID cannot be blank');
      error = true;
    } else {
      setPolicyIdError('');
    }

    // if (renewalAmount.trim() === '') {
    //   setRenewalAmountError('Renewal Amount cannot be blank');
    //   error = true;
    // } else {
    //   setRenewalAmountError('');
    // }

    if (error) {
      return; 
    }

    const renewalData = {
      policyPurchase: { policyPurchaseId },
      policyName,
      sumAssured,
      premiumAmount,
      renewalAmount,
      renewalPeriod: renewalPeriod ? renewalPeriod.toISOString() : null,
    };

    try {
      await axios.post('http://localhost:7777/customermodule/addrenewal', renewalData);
      console.log('Renewal submitted:', renewalData);
      setOpenSnackbar(true); 
    } catch (error) {
      console.error('Error during renewal submission:', error);
    }
  };

  
  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <>
      <PersistentDrawerLeft />
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          width: '100%',
          backgroundColor: '#f5f5f5',
        }}
      >
        <Grid container justifyContent="center" style={{ width: '80%', maxWidth: '600px' }}>
          <Grid item xs={12} style={{ marginBottom: '2rem' }}>
            <Typography variant="h5" align="center" gutterBottom>
              Policy Renewal Form
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <Grid container spacing={3}>
                <Grid item xs={9}>
                  <TextField
                    fullWidth
                    label="Policy Purchase ID"
                    variant="outlined"
                    value={policyPurchaseId}
                    onChange={(e) => setPolicyPurchaseId(e.target.value)}
                    error={policyIdError !== ''}
                    helperText={policyIdError}
                  />
                </Grid>
                <Grid item xs={3}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSearch}
                    style={{ height: '40px' }}
                  >
                    Search
                  </Button>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Policy Name"
                    variant="outlined"
                    value={policyName}
                    disabled
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Sum Assured"
                    variant="outlined"
                    value={sumAssured}
                    disabled
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Premium"
                    variant="outlined"
                    value={premiumAmount}
                    disabled
                  />
                </Grid>
                <Grid item xs={12}>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      className='regfield'
                      label="Renewal Period"
                      value={renewalPeriod}
                      onChange={(newValue) => setRenewalPeriod(newValue)}
                      renderInput={(params) => <TextField fullWidth {...params} />}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Renewal Amount"
                    variant="outlined"
                   // value={renewalAmount}
                    value="1100"
                    onChange={(e) => setRenewalAmount(e.target.value)}
                    error={renewalAmountError !== ''}
                    helperText={renewalAmountError}
                  />
                </Grid>
                <Grid item xs={12} style={{ textAlign: 'center' }}>
                  <Button variant="contained" color="primary" onClick={handleRenewal}>
                    Renew Policy
                  </Button>
                </Grid>
              </Grid>
            </FormControl>
          </Grid>
        </Grid>
      </div>

      
      <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          Policy renewal successful!
        </Alert>
      </Snackbar>
    </>
  );
};

export default RenewalForm;
