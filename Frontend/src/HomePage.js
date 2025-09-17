import React from 'react';
import { Grid, Typography, Box, Card, CardContent, CardHeader, Avatar } from '@material-ui/core';
import healthInsuranceImage from './images/health-insurance.jpg';
import healthPlansImage from './images/health-plans.png';
import ClockIcon from '@material-ui/icons/AccessTime';
import HospitalIcon from '@material-ui/icons/LocalHospital';
import ProfileIcon from '@material-ui/icons/AccountCircle';
import StarIcon from '@material-ui/icons/Star';
import mobileAppImage from './images/mobile-app.png';
import Header from './customerheader';
import Chatbox from './chatbox';

const HomePage = () => {
  return (
    <>
    <Chatbox></Chatbox>
    <Header/>
    <div className="root">
      <Grid container spacing={4}>
        <Grid item xs={12} sm={6}>
          <Box>
            <Typography variant="h4" className="heading">
              India's Best Health Insurer
            </Typography>
            <Typography variant="h5" className="subHeading">
              Niva Bupa Health Insurance
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} className="imageContainer">
          <img src={healthInsuranceImage} alt="Health Insurance" className="image" />
        </Grid>
      </Grid>
      <Grid container spacing={4} style={{ marginTop: '2rem' }}>
        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h3" className="mainHeading">
              Why Choose Niva Bupa
            </Typography>
            <Typography variant="body1" className="contentText">
              Trusted by over 1.4 crore+ happy customers, Niva Bupa provides a wide range of health insurance plans to suit every need.
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={4}>
              <Card className="card">
                <CardHeader
                  avatar={
                    <Avatar className="avatar">
                      <ClockIcon />
                    </Avatar>
                  }
                  title={
                    <Typography variant="h5" className="cardMainHeading">
                      30 Mins
                    </Typography>
                  }
                  className="cardHeader"
                />
                <CardContent className="cardContent">
                  <Typography variant="body1">Cashless Claim Processing</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card className="card">
                <CardHeader
                  avatar={
                    <Avatar className="avatar">
                      <HospitalIcon />
                    </Avatar>
                  }
                  title={
                    <Typography variant="h5" className="cardMainHeading">
                      15 Lakh+
                    </Typography>
                  }
                  className="cardHeader"
                />
                <CardContent className="cardContent">
                  <Typography variant="body1">Claims paid since inception</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card className="card">
                <CardHeader
                  avatar={
                    <Avatar className="avatar">
                      <ProfileIcon />
                    </Avatar>
                  }
                  title={
                    <Typography variant="h5" className="cardMainHeading">
                      1.4 Crores+
                    </Typography>
                  }
                  className="cardHeader"
                />
                <CardContent className="cardContent">
                  <Typography variant="body1">Happy customers served till date</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Grid container spacing={4} style={{ marginTop: '2rem' }}>
        <Grid item xs={12}>
          <Typography variant="h3" className="plansHeading">
            Niva Bupa Health Insurance Plans
          </Typography>
          <Typography variant="body1" className="plansContent">
            Niva Bupa health insurance plans empower you to claim your life to the fullest by giving you seamless access to the best of healthcare.
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <img src={healthPlansImage} alt="Health Plans" className="plansImage" />
        </Grid>
      </Grid>
      <Grid container spacing={4} style={{ marginTop: '2rem' }}>
        <Grid item xs={12} sm={6}>
          <div className="appHeading">
            <Typography variant="h4" className="appTitle">
              Download the <span className="appHighlight">Niva Bupa App</span> Today
            </Typography>
          </div>
          <div className="mobileAppContainer">
            <img src={mobileAppImage} alt="Mobile App" className="mobileAppImage" />
          </div>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body1" className="appSubHeading">
            Make your Health Insurance accessible on the go. Download the Niva Bupa Health App today.
          </Typography>
          <Card className="ratingCard">
            <Typography variant="h5" className="ratingText">
              5 <StarIcon /> app rating by customer
            </Typography>
            <Typography variant="body2" className="ratingText">
              The app works perfectly and provides real-time assistance. One-stop solution for most of the services - Policy details, premium certificate, network hospital details. The most important unlimited free teleconsultation feature. I used it multiple times, saving time and money.
            </Typography>
          </Card>
        </Grid>
      </Grid>

      <footer className="footer">
        <div className="footer-content">
       
          
            <img src="https://img.icons8.com/ios-filled/50/000000/internet.png" alt="Website Icon" />
            www.nivabupa.com
          
          
            <img src="https://img.icons8.com/ios-filled/50/000000/phone.png" alt="Phone Icon" />
            +91 11 41743397
          
          
            <img src="https://img.icons8.com/ios-filled/50/000000/phone-office.png" alt="Phone Office Icon" />
            1860-500-8888
          
          
            <img src="https://img.icons8.com/ios-filled/50/000000/map-pin.png" alt="Map Pin Icon" />
            1st cross,  Bayappanahalli Extension, Bangalore
          
        </div>
      </footer>
      <style jsx>{`
        .root {
          padding: 6rem 0;
        }
        .imageContainer {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .image {
          max-width: 100%;
          height: auto;
          padding-right: 30px;
        }
        .heading {
          color: #00b0ff;
          font-weight: bold;
          margin-bottom: 16px;
          padding-left: 25px;
        }
        .subHeading {
          color: #000000;
          margin-bottom: 32px;
          padding-left: 25px;
        }
        .card {
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .cardHeader {
          background-color: #00b0ff;
          color: #ffffff;
        }
        .cardContent {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .avatar {
          background-color: #ffffff;
          color: #00b0ff;
          margin-right: 16px;
        }
        .mainHeading {
          color: #000000;
          font-weight: bold;
          margin-bottom: 16px;
          font-size: 2.5rem;
          padding-left: 30px;
        }
        .contentText {
          color: #000000;
          margin-bottom: 32px;
          padding-left: 30px;
        }
        .cardMainHeading {
          color: #000000;
          font-weight: bold;
          font-size: 1.75rem;
        }
        .plansHeading {
          color: #000000;
          font-weight: bold;
          margin-bottom: 16px;
          font-size: 2.5rem;
          text-align: center;
        }
        .plansContent {
          color: #000000;
          margin-bottom: 32px;
          text-align: center;
        }
        .plansImage {
          width: 100%;
          height: auto;
          padding: 32px;
        }
        .ratingCard {
          background-color: #00b0ff;
          color: #ffffff;
          padding:
          padding: 16px;
          height: 300px;
          width: 370px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          margin-left: 150px;
        }
        .ratingText {
          margin-top: 16px;
          padding-left:16px
        }
        .mobileAppContainer {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 32px;
        }
        .mobileAppImage {
          width: 100%;
          max-width: 300px;
          height: auto;
        }
        .appHeading {
          text-align: center;
          margin-bottom: 32px;
        }
        .appTitle {
          color: #000000;
          font-weight: bold;
        }
        .appHighlight {
          color: #00b0ff;
        }
        .appSubHeading {
          text-align: center;
          margin-bottom: 16px;
        }
        .footer {
          background-color: #f7f7f7;
          padding: 32px 0;
          border-top: 1px solid #e0e0e0;
          margin-top: 50px;
        }
        .footer-content {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 40px;
        }
        .footer-content a {
          color: #000000;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .footer-content a:hover {
          text-decoration: underline;
        }
        .footer-content img {
          width: 24px;
          height: 24px;
        }
      `}</style>
    </div>
    </>
  );
};

export default HomePage;