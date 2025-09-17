package hip.iqgateway.Controller;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import hip.iqgateway.models.Customer;
import hip.iqgateway.models.PolicyDocument;
import hip.iqgateway.models.PolicyPurchase;
import hip.iqgateway.models.PolicyRenewal;
import hip.iqgateway.service.CustomerService;

@RestController
@RequestMapping("/customermodule")
@CrossOrigin("http://localhost:3000/")
public class CustomerController {
	
	//Customer
	
	@Autowired
    private CustomerService customerService;

    @PostMapping("/addcustomer")
    public void addCustomer(@RequestBody Customer customer) {
        customerService.addCustomer(customer);
    }

    @DeleteMapping("/deletecustomer/{customerId}")
    public void deleteCustomer(@PathVariable Integer customerId) {
        customerService.deleteCustomer(customerId);
    }

    @GetMapping("/getcustomer/{customerId}")
    public Customer getCustomerById(@PathVariable Integer customerId) {
        return customerService.getCustomerById(customerId);
    }

    @GetMapping("/allcustomer")
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    @PutMapping("/updatecustomer")
    public void updateCustomer(@RequestBody Customer customer) {
        customerService.updateCustomer(customer);
    }
   
    //PolicyDocument
    
    @PostMapping("/addpolicydocument")
    public void addPolicyDocument(@RequestBody PolicyDocument document) {
    	customerService.addPolicyDocument(document);
    }

    @DeleteMapping("/deletepolicydocument/{documentId}")
    public void deletePolicyDocument(@PathVariable Integer documentId) {
    	customerService.deletePolicyDocument(documentId);
    }

    @GetMapping("/getpolicydocument/{documentId}")
    public PolicyDocument getPolicyDocumentById(@PathVariable Integer documentId) {
        return customerService.getPolicyDocumentById(documentId);
    }

    @GetMapping("/allpolicydocument")
    public List<PolicyDocument> getAllPolicyDocuments() {
        return customerService.getAllPolicyDocuments();
    }

    @PutMapping("/updatepolicydocument")
    public void updatePolicyDocument(@RequestBody PolicyDocument document) {
    	customerService.updatePolicyDocument(document);
    }
   
    //PolicyPurchase
    
    @PostMapping("/addpolicypurchase")
 public void addPolicyPurchase(@RequestBody PolicyPurchase purchase) {
    	
    	customerService.addPolicyPurchase(purchase);      
    }

    @DeleteMapping("/deletepolicypurchase/{purchaseId}")
    public void deletePolicyPurchase(@PathVariable Integer purchaseId) {
    	customerService.deletePolicyPurchase(purchaseId);
    }

    @GetMapping("/getpolicypurchase/{purchaseId}")
    public PolicyPurchase getPolicyPurchaseById(@PathVariable Integer purchaseId) {
        return customerService.getPolicyPurchaseById(purchaseId);
    }

    @GetMapping("/allpolicypurchase")
    public List<PolicyPurchase> getAllPolicyPurchases() {
        return customerService.getAllPolicyPurchases();
    }
    

    @PutMapping("/updatepolicypurchase")
    public void updatePolicyPurchase(@RequestBody PolicyPurchase purchase) {
    	customerService.updatePolicyPurchase(purchase);
    }
    
    @GetMapping("/allpolicypurchasebycustomer/{customerId}")
    public List<PolicyPurchase> findPolicyPurchaseByCustId(@PathVariable Integer customerId) {
        return customerService.findPolicyPurchaseByCustId(customerId);
    }
    
    //PolicyRenewal
    
    @PostMapping("/addrenewal")
    public void addPolicyRenewal(@RequestBody PolicyRenewal renewal) {
    	customerService.addPolicyRenewal(renewal);
    }

    @DeleteMapping("/deleterenewal/{renewalId}")
    public void deletePolicyRenewal(@PathVariable Integer renewalId) {
    	customerService.deletePolicyRenewal(renewalId);
    }

    @GetMapping("/getrenewal/{renewalId}")
    public PolicyRenewal getPolicyRenewalById(@PathVariable Integer renewalId) {
        return customerService.getPolicyRenewalById(renewalId);
    }

    @GetMapping("/allrenewals")
    public List<PolicyRenewal> getAllPolicyRenewals() {
        return customerService.getAllPolicyRenewals();
    }

    @PutMapping("/updaterenewal")
    public void updatePolicyRenewal(@RequestBody PolicyRenewal renewal) {
    	customerService.updatePolicyRenewal(renewal);
    }

}
