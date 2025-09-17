package hip.iqgateway.service;

import java.util.List;

import hip.iqgateway.dto.LoginRequest;
import hip.iqgateway.dto.LoginResponse;
import hip.iqgateway.models.Covers;
import hip.iqgateway.models.Policy;
import hip.iqgateway.models.PolicyPurchase;
import hip.iqgateway.models.Users;

public interface InsuranceService {
	
	//Policy 
	
	List<Policy> getAllPolicies();
    Policy getPolicyById(String policyId);
    void addPolicy(Policy policy);
    void deletePolicy(String policyId);
    void updatePolicy(Policy policy);
    
    //Covers
    
    List<Covers> getAllCovers();
    Covers getCoverById(String coverName);
    void addCover(Covers cover);
    void deleteCover(String coverName);
    void updateCover(Covers cover);
    
    //Users
    List<Users> getAllUsers();
    Users getUserById(	Integer userId);
    void addUser(Users user);
    void deleteUser(Integer userId);
    void updateUser(Users user);
    
    //For Password 
    public String generateRandomPassword();
    
    //For Update Policy Purchase
    public void updatePolicyPurchase(PolicyPurchase purchase);
    
   //For Login 
    LoginResponse login(LoginRequest loginRequest);
    

    public void denyPolicyPurchase(PolicyPurchase purchase);
}


