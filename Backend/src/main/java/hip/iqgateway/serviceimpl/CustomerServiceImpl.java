package hip.iqgateway.serviceimpl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import hip.iqgateway.models.Customer;
import hip.iqgateway.models.Policy;
import hip.iqgateway.models.PolicyDocument;
import hip.iqgateway.models.PolicyPurchase;
import hip.iqgateway.models.PolicyRenewal;
import hip.iqgateway.repository.CustomerRepository;
import hip.iqgateway.repository.PolicyDocumentRepository;
import hip.iqgateway.repository.PolicyPurchaseRepository;
import hip.iqgateway.repository.PolicyRenewalRepository;
import hip.iqgateway.repository.PolicyRepository;
import hip.iqgateway.service.CustomerService;

@Service
public class CustomerServiceImpl implements CustomerService {

	
	@Autowired
    private CustomerRepository customerRepository;
	
	@Autowired
    private PolicyDocumentRepository policyDocumentRepository;
	
	@Autowired
    private PolicyPurchaseRepository policyPurchaseRepository;

	@Autowired
    private PolicyRepository policyRepository;
	
	@Autowired
    private PolicyRenewalRepository policyRenewalRepository;
	
	//Customer
	
    @Override
    public List<Customer> getAllCustomers() {
        List<Customer> customerList = new ArrayList<>();
        customerRepository.findAll().forEach(customerList::add);
        return customerList;
    }

    @Override
    public Customer getCustomerById(Integer customerId) {
        return customerRepository.findById(customerId).orElse(null);
    }

    @Override
    public void addCustomer(Customer customer) {
        customerRepository.save(customer);
    }

    @Override
    public void deleteCustomer(Integer customerId) {
        customerRepository.deleteById(customerId);
    }

    @Override
    public void updateCustomer(Customer customer) {
        customerRepository.save(customer);
    }
    
    @Override
    public List<PolicyDocument> getAllPolicyDocuments() {
        List<PolicyDocument> documentList = new ArrayList<>();
        policyDocumentRepository.findAll().forEach(documentList::add);
        return documentList;
    }

    @Override
    public PolicyDocument getPolicyDocumentById(Integer documentId) {
        return policyDocumentRepository.findById(documentId).orElse(null);
    }

    @Override
    public void addPolicyDocument(PolicyDocument document) {
        policyDocumentRepository.save(document);
    }

    @Override
    public void deletePolicyDocument(Integer documentId) {
        policyDocumentRepository.deleteById(documentId);
    }

    @Override
    public void updatePolicyDocument(PolicyDocument document) {
        policyDocumentRepository.save(document);
    }
    
    @Override
    public List<PolicyPurchase> getAllPolicyPurchases() {
        List<PolicyPurchase> purchaseList = new ArrayList<>();
        policyPurchaseRepository.findAll().forEach(purchaseList::add);
        return purchaseList;
    }

    @Override
    public PolicyPurchase getPolicyPurchaseById(Integer purchaseId) {
        return policyPurchaseRepository.findById(purchaseId).orElse(null);
    }

    @Override
    public void addPolicyPurchase(PolicyPurchase purchase) {
    	Customer cust = customerRepository.save(purchase.getCustomer());
    	//System.out.println(" I am Printing " + cust);
    	PolicyDocument pd=policyDocumentRepository.save(purchase.getPolicyDocument());
    	//System.out.println(" I am Printing " + pd);
    	
    	purchase.setCustomer(cust);
    	purchase.setPolicyDocument(pd);
    	
    //	System.out.println(purchase.getPolicy());
    	
    	Policy polobj = purchase.getPolicy();
    	System.out.println(polobj.getPolicyId()); 
    	polobj = policyRepository.findById(polobj.getPolicyId()).get();
    	purchase.setPolicy(polobj);
    	
    	
    	purchase.setSumAssured(polobj.getSumAssured());
    	purchase.setPremiumAmount(polobj.getPremiumAmount());
    	purchase.setPolicyName(polobj.getPolicyName());
    	purchase.setValidityPeriod(polobj.getValidityPeriod());
    	
    	
    	
     	policyPurchaseRepository.save(purchase);
    	
//    	System.out.println(pd);
//    	System.out.println(cust);
    	
    	
        
    }

    @Override
    public void deletePolicyPurchase(Integer purchaseId) {
        policyPurchaseRepository.deleteById(purchaseId);
    }

    @Override
    public void updatePolicyPurchase(PolicyPurchase purchase) {
        policyPurchaseRepository.save(purchase);
    }
    
    @Override
    public List<PolicyPurchase>findPolicyPurchaseByCustId(Integer customerId){
    	return policyPurchaseRepository.findpolicyPurchases(customerId);
    }
    
    @Override
    public List<PolicyRenewal> getAllPolicyRenewals() {
        List<PolicyRenewal> renewalList = new ArrayList<>();
        policyRenewalRepository.findAll().forEach(renewalList::add);
        return renewalList;
    }

    @Override
    public PolicyRenewal getPolicyRenewalById(Integer renewalId) {
        return policyRenewalRepository.findById(renewalId).orElse(null);
    }

    @Override
    public void addPolicyRenewal(PolicyRenewal renewal) {
        policyRenewalRepository.save(renewal);
    }

    @Override
    public void deletePolicyRenewal(Integer renewalId) {
        policyRenewalRepository.deleteById(renewalId);
    }

    @Override
    public void updatePolicyRenewal(PolicyRenewal renewal) {
        policyRenewalRepository.save(renewal);
    }
}
