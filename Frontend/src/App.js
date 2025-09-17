import logo from './logo.svg';
import './App.css';
import AddPolicyForm from './addpolicy';
import HomePage from './HomePage';
import CoverForm from './covers';
import PurchasePolicyForm from './policypurchase';
import ModifyPolicyForm from './modifypolicy';
import ViewPolicy from './viewpolicies';
import Header from './customerheader';
import InsurancePolicyList from './explorepolicies';
import PolicyRenewalForm from './policyrenewal';
import ViewPurchasedPolicies from './viewpurchasepolicies';
import InsuranceHeader from './insuranceheader';
import InsuranceLoginPage from './insurancelogin';
import CustomerLoginPage from './customerLogin';
import PersistentDrawerLeft from './customerdashboard';
import {  Routes, Route } from 'react-router-dom';
import StepForm from './policypurchase';
import LoginPage from './insurancelogin';
import RenewalForm from './policyrenewal';
import Chatbox from './chatbox';
import Notifications from './email';
import HomeComponentVideo from './dashboardhomevideo';

function App() {
  return (
   
    <div>
      {/* <Header></Header> */}
      <Routes>
      <Route path="/" element = {<HomePage/> }> </Route>
      <Route path="/explorepolicies" element = { <InsurancePolicyList/> }> </Route>
      <Route path="/policypurchase/:policyId" element = { <StepForm/> }> </Route>
      <Route path="/customerlogin" element = { <CustomerLoginPage/> }> </Route>
      <Route path="/agentlogin" element = { <LoginPage/> }> </Route>
      <Route path="/customerdashboard" element = { <PersistentDrawerLeft/> }> </Route>
      <Route path="/policyrenewal" element = { <RenewalForm/> }> </Route>
      <Route path="/viewpurchasedpolicies" element = { <ViewPurchasedPolicies/> }> </Route>
      <Route path="/insuranceheader" element = { <InsuranceHeader/> }> </Route>
      <Route path="/createpolicy" element = { <AddPolicyForm/> }> </Route>
      <Route path="/modifypolicy" element = { <ModifyPolicyForm/> }> </Route>
      <Route path="/viewpolicies" element = { <ViewPolicy/> }> </Route>
      <Route path="/addcovers" element = { <CoverForm/> }> </Route>
      <Route path="/notifications" element = { <Notifications/> }> </Route>
      <Route path="/homepagevideo" element = { <HomeComponentVideo/> }> </Route>

      

      
      </Routes>

      
      {/* <AddPolicyForm></AddPolicyForm> */}
      {/* <HomePage></HomePage> */}
      {/* <CoverForm></CoverForm> */}
      {/* <PurchasePolicyForm></PurchasePolicyForm> */}
      {/* <ModifyPolicyForm></ModifyPolicyForm> */}
      {/* <ViewPolicy></ViewPolicy> */}
      
      {/* <InsurancePolicyList></InsurancePolicyList> */}
      {/* <PolicyRenewalForm></PolicyRenewalForm> */}
      {/* <ViewPurchasedPolicies></ViewPurchasedPolicies> */}
      {/* <InsuranceHeader></InsuranceHeader> */}
      {/* <InsuranceLoginPage></InsuranceLoginPage> */}
      {/* <CustomerLoginPage></CustomerLoginPage> */}
      {/* <PersistentDrawerLeft></PersistentDrawerLeft> */}
      
    </div>
    
   
  );
}

export default App;
