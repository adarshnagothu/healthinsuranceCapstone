import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { useTable } from 'react-table';
import axios from 'axios';
import { makeStyles, createTheme, ThemeProvider } from '@material-ui/core/styles';
import {
  Box,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Snackbar,
  Slide
} from '@material-ui/core';
import { Alert, AlertTitle } from '@material-ui/lab';
import InsuranceHeader from './insuranceheader';

const theme = createTheme({
  palette: {
    error: {
      main: '#f44336'
    }
  }
});

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    backgroundColor: '#f5f5f5'
  },
  table: {
    width: '95%',
    borderCollapse: 'collapse',
    marginBottom: theme.spacing(4),
    marginLeft: theme.spacing(4),
    '& th, & td': {
      padding: theme.spacing(2),
      textAlign: 'left',
      borderBottom: `1px solid ${theme.palette.divider}`
    },
    '& th': {
      backgroundColor: theme.palette.grey[200]
    }
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(4),
    backgroundColor: '#fff',
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[3]
  },
  formField: {
    marginBottom: theme.spacing(2),
    width: '100%'
  },
  button: {
    width: '100px',
    marginLeft: theme.spacing(2)
  }
}));

const CoverForm = () => {
  const [coverName, setCoverName] = useState('');
  const [coverDesc, setCoverDesc] = useState('');
  const [tableData, setTableData] = useState([]);
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const classes = useStyles(theme);

  useEffect(() => {
    const fetchCovers = async () => {
      try {
        const response = await axios.get('http://localhost:7777/insurancemodule/allcovers');
        setTableData(response.data);
      } catch (error) {
        console.error('Error fetching covers:', error);
      }
    };

    fetchCovers();
  }, []);

  const validate = () => {
    let tempErrors = {};
    tempErrors.coverName = coverName ? '' : 'Cover Name is required.';
    tempErrors.coverDesc = coverDesc ? '' : 'Cover Description is required.';
    setErrors(tempErrors);
    return Object.values(tempErrors).every(x => x === '');
  };

  const handleAdd = useCallback(() => {
    setOpen(true);
  }, []);

  const handleSave = useCallback(async () => {
    if (validate()) {
      try {
        const response = await axios.post('http://localhost:7777/insurancemodule/addcover', {
          coverName,
          coverDesc
        });

        if (response.status === 200) {
          const newData = [...tableData, { coverName, coverDesc }];
          setTableData(newData);
          setCoverName('');
          setCoverDesc('');
          setOpen(false);
          setSaveSuccess(true);
        } else {
          throw new Error('Failed to save cover');
        }
      } catch (error) {
        console.error('Error:', error);
      }
    }
  }, [coverName, coverDesc, tableData, validate]);

  const handleCancel = useCallback(() => {
    setCoverName('');
    setCoverDesc('');
    setErrors({});
    setOpen(false);
  }, []);

  const handleDelete = useCallback(async (coverName) => {
    try {
      const response = await axios.delete(`http://localhost:7777/insurancemodule/deletecover/${coverName}`);

      if (response.status === 200) {
        const newData = tableData.filter((item) => item.coverName !== coverName);
        setTableData(newData);
        setDeleteSuccess(true);
      } else {
        throw new Error('Failed to delete cover');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  }, [tableData]);

  const columns = useMemo(
    () => [
      { Header: 'Cover Name', accessor: 'coverName' },
      { Header: 'Cover Description', accessor: 'coverDesc' },
      {
        Header: 'Actions',
        Cell: ({ row }) => (
          <Button
            variant="contained"
            color="secondary"
            onClick={() => handleDelete(row.original.coverName)}
          >
            Delete
          </Button>
        )
      }
    ],
    [handleDelete]
  );

  const tableInstance = useTable({ columns, data: tableData });

  const handleSaveSuccess = () => {
    setSaveSuccess(false);
  };

  const handleDeleteSuccess = () => {
    setDeleteSuccess(false);
  };

  return (
    <>
    <InsuranceHeader/>
    <ThemeProvider theme={theme}>
      <Box className={classes.root}>
        <table className={classes.table} {...tableInstance.getTableProps()}>
          <thead>
            {tableInstance.headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th {...column.getHeaderProps()}>{column.render('Header')}</th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...tableInstance.getTableBodyProps()}>
            {tableInstance.rows.map((row, i) => {
              tableInstance.prepareRow(row);
              return (
                <tr {...row.getRowProps()}>
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()}>{cell.render('Cell')}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        <Button
          variant="contained"
          color="primary"
          onClick={handleAdd}
          style={{ marginBottom: '16px', marginLeft: theme.spacing(4) }}
        >
          Add cover
        </Button>
        <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
          <DialogTitle>Add Cover Details</DialogTitle>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Cover Name"
                  value={coverName}
                  onChange={(e) => setCoverName(e.target.value)}
                  variant="outlined"
                  className={classes.formField}
                  error={Boolean(errors.coverName)}
                  helperText={errors.coverName}
                  required
                  fullWidth
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Cover Description"
                  value={coverDesc}
                  onChange={(e) => setCoverDesc(e.target.value)}
                  variant="outlined"
                  className={classes.formField}
                  error={Boolean(errors.coverDesc)}
                  helperText={errors.coverDesc}
                  required
                  multiline
                  rows={4}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} container justifyContent="center">
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSave}
                  className={classes.button}
                >
                  Save
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={handleCancel}
                  className={classes.button}
                >
                  Cancel
                </Button>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>
        <Snackbar
          open={saveSuccess}
          autoHideDuration={3000}
          onClose={handleSaveSuccess}
          TransitionComponent={Slide}
        >
          <Alert severity="success" elevation={6} variant="filled">
            <AlertTitle>Success</AlertTitle>
            Cover added successfully!
          </Alert>
        </Snackbar>
        <Snackbar
          open={deleteSuccess}
          autoHideDuration={3000}
          onClose={handleDeleteSuccess}
          TransitionComponent={Slide}
        >
          <Alert severity="success" elevation={6} variant="filled">
            <AlertTitle>Success</AlertTitle>
            Cover deleted successfully!
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
    </>
  );
};

export default CoverForm;