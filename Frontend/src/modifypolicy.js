import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Chip,
  TextField,
  Typography,
  ThemeProvider,
  createTheme,
  Snackbar,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { Formik, Form, Field, FieldArray } from 'formik';
import * as Yup from 'yup';
import Autocomplete from '@material-ui/lab/Autocomplete';
import axios from 'axios';
import InsuranceHeader from './insuranceheader';

const theme = createTheme({
  palette: {
    error: {
      main: '#f44336',
    },
  },
});

const ModifyPolicyForm = () => {
  const [allCovers, setAllCovers] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    
    axios.get('http://localhost:7777/insurancemodule/allcovers')
      .then(response => {
        setAllCovers(response.data);
      })
      .catch(error => console.error('Error fetching covers:', error));
  }, []);

  const validationSchema = Yup.object().shape({
    policyId: Yup.string().required('Policy ID is required'),
    policyName: Yup.string().required('Policy Name is required'),
    sumAssured: Yup.number().required('Sum Assured is required'),
    premiumAmount: Yup.number().required('Premium Amount is required'),
    covers: Yup.array().min(1, 'Select at least one Cover').required('Covers are required'),
    validityPeriod: Yup.string().required('Validity Period is required'),
  });

  const handleSubmit = async (values, actions) => {
    try {
      // Update policy
      await axios.put('http://localhost:7777/insurancemodule/updatepolicy', values);
      setSnackbarMessage('Policy updated successfully!');
      setSnackbarOpen(true);
    } catch (error) {
      console.error('Error updating policy:', error);
      setSnackbarMessage('Error updating policy. Please try again later.');
      setSnackbarOpen(true);
    } finally {
      actions.setSubmitting(false);
    }
  };

  const handleSearch = async (policyId, setFieldValue) => {
    try {
      
      const response = await axios.get(`http://localhost:7777/insurancemodule/getpolicy/${policyId}`);
      if (response.data) {
        const policyData = response.data;
        setFieldValue('policyId', policyData.policyId);
        setFieldValue('policyName', policyData.policyName);
        setFieldValue('sumAssured', policyData.sumAssured);
        setFieldValue('premiumAmount', policyData.premiumAmount);
        setFieldValue('covers', policyData.covers);
        setFieldValue('validityPeriod', policyData.validityPeriod); // Set validity period
      } else {
        throw new Error('Policy ID does not exist');
      }
    } catch (error) {
      console.error('Error fetching policy:', error);
      setSnackbarMessage('Policy ID does not exist. Please try again.');
      setSnackbarOpen(true);
    }
  };

  const handleDelete = async (policyId) => {
    try {
      
      await axios.delete(`http://localhost:7777/insurancemodule/deletepolicy/${policyId}`);
      setSnackbarMessage('Policy deleted successfully!');
      setSnackbarOpen(true);
    } catch (error) {
      console.error('Error deleting policy:', error);
      setSnackbarMessage('Error deleting policy. Please try again later.');
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <InsuranceHeader />
      <ThemeProvider theme={theme}>
        <Box style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '16px' }}>
          <Typography variant="h4" component="h1" gutterBottom style={{ marginBottom: '24px' }}>
            Modify Policy
          </Typography>
          <Formik
            initialValues={{
              policyId: '',
              policyName: '',
              sumAssured: '',
              premiumAmount: '',
              covers: [],
              validityPeriod: '',
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, setFieldValue, values }) => (
              <Form style={{ width: '100%', maxWidth: '600px', backgroundColor: '#fff', padding: '32px', borderRadius: '4px', boxShadow: '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 6px 10px 0px rgba(0,0,0,0.14), 0px 1px 18px 0px rgba(0,0,0,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '24px' }}>
                <Box style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '16px' }}>
                  <Field
                    as={TextField}
                    name="policyId"
                    label="Policy ID"
                    variant="outlined"
                    margin="normal"
                    style={{ width: '80%' }}
                    error={touched.policyId && !!errors.policyId}
                    helperText={touched.policyId && errors.policyId}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    type="button"
                    onClick={() => handleSearch(values.policyId, setFieldValue)}
                    style={{ height: '40px', marginTop: '20px' }}
                  >
                    Search
                  </Button>
                </Box>
                <Field
                  as={TextField}
                  name="policyName"
                  label="Policy Name"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  style={{ marginBottom: '16px' }}
                  error={touched.policyName && !!errors.policyName}
                  helperText={touched.policyName && errors.policyName}
                />
                <Field
                  as={TextField}
                  name="sumAssured"
                  label="Sum Assured"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  style={{ marginBottom: '16px' }}
                  error={touched.sumAssured && !!errors.sumAssured}
                  helperText={touched.sumAssured && errors.sumAssured}
                />
                <Field
                  as={TextField}
                  name="premiumAmount"
                  label="Premium Amount"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  style={{ marginBottom: '16px' }}
                  error={touched.premiumAmount && !!errors.premiumAmount}
                  helperText={touched.premiumAmount && errors.premiumAmount}
                />
                <FieldArray
                  name="covers"
                  render={(arrayHelpers) => (
                    <div style={{ marginBottom: '16px', width: '100%' }}>
                      <Autocomplete
                        multiple
                        options={allCovers}
                        getOptionLabel={(option) => option.coverName}
                        value={values.covers}
                        onChange={(event, newValue) => {
                          setFieldValue('covers', newValue);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            variant="outlined"
                            label="Covers"
                            placeholder="Select covers"
                            style={{ width: '100%' }}
                            error={touched.covers && !!errors.covers}
                            helperText={touched.covers && errors.covers}
                          />
                        )}
                      />
                    </div>
                  )}
                />
                <Field
                  as={TextField}
                  name="validityPeriod"
                  label="Validity Period"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  style={{ marginBottom: '16px' }}
                  error={touched.validityPeriod && !!errors.validityPeriod}
                  helperText={touched.validityPeriod && errors.validityPeriod}
                />
                <Box style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginTop: '16px' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    style={{ marginBottom: '16px' }}
                  >
                    Update
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    type="button"
                    style={{ marginBottom: '16px' }}
                    onClick={() => {
                      if (values.policyId) {
                        handleDelete(values.policyId);
                      }
                    }}
                  >
                    Delete
                  </Button>
                </Box>
                {(Object.keys(errors).length > 0 && Object.keys(touched).length > 0) && (
                  <Alert severity="error" style={{ width: '100%', marginTop: '16px' }}>
                    Please fill in all required fields.
                  </Alert>
                )}
              </Form>
            )}
          </Formik>
        </Box>
      </ThemeProvider>
            <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarMessage.includes('successfully') ? 'success' : 'error'} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ModifyPolicyForm;