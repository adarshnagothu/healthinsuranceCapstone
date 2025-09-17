import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { makeStyles } from '@material-ui/core/styles';
import {
  TextField,
  Button,
  Grid,
  Typography,
  FormHelperText,
  FormControl,
  Chip,
} from '@material-ui/core';
import Autocomplete from '@mui/lab/Autocomplete';
import InsuranceHeader from './insuranceheader';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from 'dayjs';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  form: {
    width: '80%',
    maxWidth: '600px',
    padding: theme.spacing(3),
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[5],
    borderRadius: theme.shape.borderRadius,
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  chip: {
    margin: theme.spacing(0.5),
  },
  selectFormControl: {
    minWidth: '100%',
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(1),
  },
}));

const AddPolicyForm = () => {
  const classes = useStyles();
  const [policyId, setPolicyId] = useState('');
  const [policyIdError, setPolicyIdError] = useState(false);
  const [policyName, setPolicyName] = useState('');
  const [sumAssured, setSumAssured] = useState('');
  const [sumAssuredError, setSumAssuredError] = useState(false);
  const [premiumAmount, setPremiumAmount] = useState('');
  const [premiumAmountError, setPremiumAmountError] = useState(false);
  const [validityPeriod, setValidityPeriod] = useState(null);
  const [validityPeriodError, setValidityPeriodError] = useState(false);
  const [selectedCovers, setSelectedCovers] = useState([]);
  const [selectedCoversError, setSelectedCoversError] = useState(false);
  const [coverOptions, setCoverOptions] = useState([]);
  const [errors, setErrors] = useState({
    policyId: false,
    policyName: false,
    sumAssured: false,
    premiumAmount: false,
    validityPeriod: false,
    covers: false,
  });

  useEffect(() => {
    axios.get('http://localhost:7777/insurancemodule/allcovers')
      .then(response => {
        setCoverOptions(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the cover options!', error);
      });
  }, []);

  const handleSumAssuredChange = (event) => {
    const { value } = event.target;
    const formattedValue = value.replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    setSumAssured(formattedValue);
    setSumAssuredError(false);
  };

  const handlePremiumAmountChange = (event) => {
    const { value } = event.target;
    const formattedValue = value.replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    setPremiumAmount(formattedValue);
    setPremiumAmountError(false);
  };

  const handleValidityPeriodChange = (value) => {
    setValidityPeriod(value ? value.format('YYYY-MM-DD') : null);
    setValidityPeriodError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let hasErrors = false;
    

    if (!policyId) {
      setPolicyIdError(true);
      hasErrors = true;
    }
    if (!policyName) {
      setErrors((prevErrors) => ({ ...prevErrors, policyName: true }));
      hasErrors = true;
    }
    if (!sumAssured) {
      setSumAssuredError(true);
      hasErrors = true;
    } else {
      setSumAssuredError(false);
    }
    if (!premiumAmount) {
      setPremiumAmountError(true);
      hasErrors = true;
    } else {
      setPremiumAmountError(false);
    }
    if (!validityPeriod) {
      setErrors((prevErrors) => ({ ...prevErrors, validityPeriod: true }));
      hasErrors = true;
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, validityPeriod: false }));
    }
    if (selectedCovers.length === 0) {
      setSelectedCoversError(true);
      hasErrors = true;
    } else {
      setSelectedCoversError(false);
    }

    if (!hasErrors) {
      // Map selectedCovers to match the backend expectations
      const coversToSend = selectedCovers.map((cover) => ({ coverName: cover.coverName }));

      axios.post('http://localhost:7777/insurancemodule/addpolicy', {
        policyId,
        policyName,
        sumAssured: sumAssured.replace(/,/g, ''), // Remove commas for number format
        premiumAmount: premiumAmount.replace(/,/g, ''), // Remove commas for number format
        validityPeriod,
        covers: coversToSend,
      })
      .then(response => {
        toast.success('Policy added successfully!');
      })
      .catch(error => {
        console.error('There was an error adding the policy!', error);
        toast.error('There was an error adding the policy!');
      });
    }
  };

  return (
    <>
      <InsuranceHeader />
      <div className={classes.root}>
        <form className={classes.form} onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h5" align="center" gutterBottom>
                Insurance Policy Form
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Policy ID*"
                variant="outlined"
                value={policyId}
                onChange={(e) => {
                  setPolicyId(e.target.value);
                  setPolicyIdError(false);
                }}
                error={policyIdError}
                helperText={policyIdError && 'Policy ID cannot be blank'}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Policy Name*"
                variant="outlined"
                value={policyName}
                onChange={(e) => {
                  setPolicyName(e.target.value);
                  setErrors((prevErrors) => ({ ...prevErrors, policyName: false }));
                }}
                error={errors.policyName}
                helperText={errors.policyName && 'Policy name cannot be blank'}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Sum Assured *"
                variant="outlined"
                value={sumAssured}
                onChange={handleSumAssuredChange}
                error={sumAssuredError}
                helperText={sumAssuredError && 'Sum assured cannot be blank'}
                InputProps={{
                  startAdornment: '₹',
                }}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Premium Amount *"
                variant="outlined"
                value={premiumAmount}
                onChange={handlePremiumAmountChange}
                error={premiumAmountError}
                helperText={premiumAmountError && 'Premium amount cannot be blank'}
                InputProps={{
                  startAdornment: '₹',
                }}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  className='regfield'
                  sx={{ width: '98%', marginLeft: '6px' }}
                  label="Validity Period *"
                  value={validityPeriod ? dayjs(validityPeriod) : null}
                  onChange={handleValidityPeriodChange}
                  renderInput={(params) => (
                    <TextField {...params} variant="outlined" error={errors.validityPeriod} helperText={errors.validityPeriod && 'Validity period cannot be blank'} />
                  )}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth error={selectedCoversError} className={classes.selectFormControl}>
                <Autocomplete
                  multiple
                  options={coverOptions}
                  getOptionLabel={(option) => option.coverName}
                 
                  value={selectedCovers}
                  onChange={(event, newValue) => {
                    setSelectedCovers(newValue);
                    setErrors((prevErrors) => ({ ...prevErrors, covers: false }));
                  }}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip key={index} label={option.coverName} {...getTagProps({ index })} className={classes.chip} />
                    ))
                  }
                  renderInput={(params) => (
                    <TextField {...params} variant="outlined" label="Covers *" />
                  )}
                />
                {selectedCoversError && <FormHelperText>Select at least one cover</FormHelperText>}
              </FormControl>
            </Grid>
            <Grid item xs={12} className={classes.buttonContainer}>
              <Button type="submit" variant="contained" color="primary">
                Add Policy
              </Button>
            </Grid>
          </Grid>
        </form>
      </div>
      <ToastContainer />
    </>
  );
};

export default AddPolicyForm;