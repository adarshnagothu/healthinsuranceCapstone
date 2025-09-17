import React, { Component } from 'react';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  withStyles,
  createTheme,
  ThemeProvider,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import Header from './customerheader';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const theme = createTheme({
  palette: {
    error: {
      main: '#f44336',
    },
  },
});

const styles = (theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    backgroundColor: '#f5f5f5',
    padding: theme.spacing(2),
    
    
  },
  form: {
    width: '100%',
    maxWidth: '600px',
    backgroundColor: '#fff',
    padding: theme.spacing(4),
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[3],
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    
    
  },
  button: {
    marginTop: theme.spacing(2),
  },
  stepper: {
    width: '100%',
    marginBottom: theme.spacing(2),
    marginTop:theme.spacing(-6),
    
  },
  card: {
    margin: theme.spacing(1),
    cursor: 'pointer',
  },
  cardSelected: {
    border: `2px solid ${theme.palette.primary.main}`,
  },
  formRow: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
  },
  formField: {
    marginBottom: theme.spacing(2),
    flex: '0 48%',
  },
  uploadButton: {
    margin: theme.spacing(1, 0),
  },
  paymentMethodContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: theme.spacing(2),
  },
});

class StepFormInner extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      activeStep: 0,
      paymentMethod: 'card',
      open: false,
      documentFile1: null,
      documentFile2: null,
      customer: {
        firstName: '',
        lastName: '',
        email: '',
        phNum: '',
        aadharNum: '',
        panNo: '',
        address: '',
      },
      policyDocument: {
        documentFile1: null,
        documentFile2: null,
      },
      policy: { policyId: this.props.policyId },
      formErrors: {},
    };
  }

  handleNext = () => {
    const errors = this.validateStep(this.state.activeStep);
    this.setState({ formErrors: errors });
    if (Object.keys(errors).length === 0) {
      this.setState((prevState) => ({
        activeStep: prevState.activeStep + 1,
      }));
    }
  };

  handleBack = () => {
    this.setState((prevState) => ({
      activeStep: prevState.activeStep - 1,
    }));
  };

  handlePaymentMethodChange = (method) => {
    this.setState({ paymentMethod: method });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      customer: {
        ...prevState.customer,
        [name]: value,
      },
    }));
  };

  handleFileChange = (name, file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      this.setState((prevState) => ({
        policyDocument: {
          ...prevState.policyDocument,
          [name]: reader.result.split(',')[1], 
        },
        [name]: file,
      }));
    };
    reader.readAsDataURL(file);
  };

  validateStep = (step) => {
    const { customer, policyDocument } = this.state;
    const errors = {};
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phonePattern = /^\d{10}$/;
    const aadharPattern = /^\d{12}$/;
    const panPattern = /^[a-zA-Z0-9]{10}$/i;

    if (step === 0) {
      if (!customer.firstName) errors.firstName = 'First Name is required';
      if (!customer.lastName) errors.lastName = 'Last Name is required';
      if (!customer.email || !emailPattern.test(customer.email)) errors.email = 'Valid Email is required';
      if (!customer.phNum || !phonePattern.test(customer.phNum)) errors.phNum = 'Valid Phone Number is required';
      if (!customer.aadharNum || !aadharPattern.test(customer.aadharNum)) errors.aadharNum = 'Valid Aadhar Number is required';
      if (!customer.panNo || !panPattern.test(customer.panNo)) errors.panNo = 'Valid PAN Number is required';
      if (!customer.address) errors.address = 'Address is required';
    } else if (step === 1) {
      if (!policyDocument.documentFile1) errors.documentFile1 = 'Aadhar Card is required';
      if (!policyDocument.documentFile2) errors.documentFile2 = 'PAN Card is required';
    }
    return errors;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.state.activeStep === 2) {
      this.submitForm();
    } else {
      this.handleNext();
    }
  };

  submitForm = async () => {
    const { customer, policyDocument, policy } = this.state;

    try {
      const fields = {
        customer: { ...customer },
        policy: { ...policy },
        policyDocument: {
          documentFile1: policyDocument.documentFile1,
          documentFile2: policyDocument.documentFile2,
        },
      };

      await axios.post('http://localhost:7777/customermodule/addpolicypurchase', fields);

      this.setState({ open: true });
      console.log('Form Submitted', fields);
    } catch (error) {
      console.error('Error submitting form', error);
      
    }
  };

  render() {
    const { classes } = this.props;
    const { activeStep, paymentMethod, open, policyDocument, customer, formErrors } = this.state;
    const steps = ['Customer Details', 'Document Upload', 'Payment'];

    return (
      <>
        <Header />
        <ThemeProvider theme={theme}>
          <Box className={classes.root}>
            <Stepper activeStep={activeStep} className={classes.stepper}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <form className={classes.form} onSubmit={this.handleSubmit}>
              {activeStep === 0 && (
                <>
                  <Box className={classes.formRow} style={{height:"400"}} >
                    <TextField
                      name="firstName"
                      label="First Name"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={customer.firstName}
                      onChange={this.handleChange}
                      error={!!formErrors.firstName}
                      helperText={formErrors.firstName}
                      className={classes.formField}
                    />
                    <TextField
                      name="lastName"
                      label="Last Name"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={customer.lastName}
                      onChange={this.handleChange}
                      error={!!formErrors.lastName}
                      helperText={formErrors.lastName}
                      className={classes.formField}
                    />
                  </Box>
                  <TextField
                    name="email"
                    label="Email"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={customer.email}
                    onChange={this.handleChange}
                    error={!!formErrors.email}
                    helperText={formErrors.email}
                  />
                  <Box className={classes.formRow}>
                    <TextField
                      name="phNum"
                      label="Phone Number"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={customer.phNum}
                      onChange={this.handleChange}
                      error={!!formErrors.phNum}
                      helperText={formErrors.phNum}
                      className={classes.formField}
                    />
                    <TextField
                      name="aadharNum"
                      label="Aadhar Number"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={customer.aadharNum}
                      onChange={this.handleChange}
                      error={!!formErrors.aadharNum}
                      helperText={formErrors.aadharNum}
                      className={classes.formField}
                    />
                  </Box>
                  <Box className={classes.formRow}>
                    <TextField
                      name="panNo"
                      label="PAN Number"
                      variant="outlined"
                      fullWidth
                      
                      margin="normal"
                      value={customer.panNo}
                      onChange={this.handleChange}
                      error={!!formErrors.panNo}
                      helperText={formErrors.panNo}
                      className={classes.formField}
                    />
                    <TextField
                      name="address"
                      label="Address"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={customer.address}
                      onChange={this.handleChange}
                      error={!!formErrors.address}
                      helperText={formErrors.address}
                      className={classes.formField}
                    />
                  </Box>
                </>
              )}
              {activeStep === 1 && (
                <>
                
                  <Button 
                    variant="contained"
                    component="label"
                    className={classes.uploadButton}
                    fullWidth
                    color={policyDocument.documentFile1 ? 'primary' : 'default'}
                  >
                    {policyDocument.documentFile1 ? 'Aadhar Card Uploaded' : 'Upload Aadhar Card'}
                    <input
                      type="file"
                      hidden
                      onChange={(e) => this.handleFileChange('documentFile1', e.target.files[0])}
                    />
                  </Button>
                  {formErrors.documentFile1 && (
                    <Alert severity="error">{formErrors.documentFile1}</Alert>
                  )}
                  {policyDocument.documentFile1 && (
                    <Typography variant="body2" color="textSecondary">
                      {policyDocument.documentFile1.name}
                    </Typography>
                  )}
                  <Button
                    variant="contained"
                    component="label"
                    className={classes.uploadButton}
                    fullWidth
                    color={policyDocument.documentFile2 ? 'primary' : 'default'}
                  >
                    {policyDocument.documentFile2 ? 'PAN Card Uploaded' : 'Upload PAN Card'}
                    <input
                      type="file"
                      hidden
                      onChange={(e) => this.handleFileChange('documentFile2', e.target.files[0])}
                    />
                  </Button>
                  {formErrors.documentFile2 && (
                    <Alert severity="error">{formErrors.documentFile2}</Alert>
                  )}
                  {policyDocument.documentFile2 && (
                    <Typography variant="body2" color="textSecondary">
                      {policyDocument.documentFile2.name}
                    </Typography>
                  )}
                </>
                
              )}
              {activeStep === 2 && (
                <>
                  <TextField
                    name="amount"
                    label="Amount"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value="1500"
                    disabled
                  />
                  <div className={classes.paymentMethodContainer}>
                    <Card
                      className={`${classes.card} ${paymentMethod === 'card' && classes.cardSelected}`}
                      onClick={() => this.handlePaymentMethodChange('card')}
                    >
                      <CardActionArea>
                        <CardContent>
                          <Typography variant="h6">Card Payment</Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                    <Card
                      className={`${classes.card} ${paymentMethod === 'upi' && classes.cardSelected}`}
                      onClick={() => this.handlePaymentMethodChange('upi')}
                    >
                      <CardActionArea>
                        <CardContent>
                          <Typography variant="h6">UPI Payment</Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </div>
                  {paymentMethod === 'card' && (
                    <>
                      <TextField
                        name="cardNumber"
                        label="Card Number"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                      />
                      <Box className={classes.formRow}>
                        <TextField
                          name="expiryDate"
                          label="Expiry Date"
                          variant="outlined"
                          fullWidth
                          margin="normal"
                          className={classes.formField}
                        />
                        <TextField
                          name="cvv"
                          label="CVV"
                          variant="outlined"
                          fullWidth
                          margin="normal"
                          className={classes.formField}
                        />
                      </Box>
                    </>
                  )}
                  {paymentMethod === 'upi' && (
                    <TextField
                      name="upiId"
                      label="UPI ID"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                    />
                  )}
                </>
              )}
              <div>
                {activeStep !== 0 && (
                  <Button onClick={this.handleBack} className={classes.button}>
                    Back
                  </Button>
                )}
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.button}
                >
                  {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
                </Button>
              </div>
            </form>
            <Dialog open={open} onClose={this.handleClose}>
              <DialogTitle>Form Submitted</DialogTitle>
              <DialogContent>
                <Typography>Your form has been successfully submitted.</Typography>
              </DialogContent>
              <DialogActions>
                <Button onClick={this.handleClose} color="primary">
                  Close
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        </ThemeProvider>
      </>
    );
  }
}

const StepForm = withStyles(styles)(StepFormInner);

export default (props) => {
  const params = useParams();
  return <StepForm {...props} policyId={params.policyId} />;
};
