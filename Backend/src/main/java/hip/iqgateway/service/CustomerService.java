package hip.iqgateway.service;

import java.util.List;

import hip.iqgateway.models.Customer;
import hip.iqgateway.models.PolicyDocument;
import hip.iqgateway.models.PolicyPurchase;
import hip.iqgateway.models.PolicyRenewal;

public interface CustomerService {
		
		//Customer
		
	    List<Customer> getAllCustomers();
	    Customer getCustomerById(Integer customerId);
	    void addCustomer(Customer customer);
	    void deleteCustomer(Integer customerId);
	    void updateCustomer(Customer customer);
	
	    //PolicyDocument
	    
	    
	        List<PolicyDocument> getAllPolicyDocuments();
	        PolicyDocument getPolicyDocumentById(Integer documentId);
	        void addPolicyDocument(PolicyDocument document);
	        void deletePolicyDocument(Integer documentId);
	        void updatePolicyDocument(PolicyDocument document);
	    
    
	   //PolicyPurchase
	    
	        List<PolicyPurchase> getAllPolicyPurchases();
	        PolicyPurchase getPolicyPurchaseById(Integer purchaseId);
	        void addPolicyPurchase(PolicyPurchase purchase);
	        void deletePolicyPurchase(Integer purchaseId);
	        void updatePolicyPurchase(PolicyPurchase purchase);
	        
	        List<PolicyPurchase>findPolicyPurchaseByCustId(Integer customerId);
	        
	   //PolicyRenewal
	        
	        List<PolicyRenewal> getAllPolicyRenewals();
	        PolicyRenewal getPolicyRenewalById(Integer renewalId);
	        void addPolicyRenewal(PolicyRenewal renewal);
	        void deletePolicyRenewal(Integer renewalId);
	        void updatePolicyRenewal(PolicyRenewal renewal);
	        
	   
//	        public void addPolicyPurchase(PolicyPurchase purchase, Customer customer, PolicyDocument document);


}
