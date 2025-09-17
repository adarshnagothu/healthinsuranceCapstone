package hip.iqgateway.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import hip.iqgateway.dto.LoginRequest;
import hip.iqgateway.dto.LoginResponse;
import hip.iqgateway.models.Covers;
import hip.iqgateway.models.Policy;
import hip.iqgateway.models.PolicyPurchase;
import hip.iqgateway.models.Users;
import hip.iqgateway.service.InsuranceService;

@RestController
@RequestMapping("/insurancemodule")
@CrossOrigin("http://localhost:3000/")
public class InsuranceController {
   
	
	@Autowired
    private InsuranceService insuranceService;
	
	

    @PostMapping("/addpolicy")
    public void addPolicy(@RequestBody Policy policy) {
    	insuranceService.addPolicy(policy);
    }

    @DeleteMapping("/deletepolicy/{policyId}")
    public void deletePolicy(@PathVariable String policyId) {
    	insuranceService.deletePolicy(policyId);
    }

    @GetMapping("/getpolicy/{policyId}")
    public Policy getPolicyById(@PathVariable String policyId) {
        return insuranceService.getPolicyById(policyId);
    }

    @GetMapping("/allpolicies")
    public List<Policy> getAllPolicies() {
        return insuranceService.getAllPolicies();
    }

    @PutMapping("/updatepolicy")
    public void updatePolicy(@RequestBody Policy policy) {
    	insuranceService.updatePolicy(policy);
    }
    
    //Covers 
    
    @PostMapping("/addcover")
    public void addCover(@RequestBody Covers cover) {
    	insuranceService.addCover(cover);
    }

    @DeleteMapping("/deletecover/{coverName}")
    public void deleteCover(@PathVariable String coverName) {
    	insuranceService.deleteCover(coverName);
    }

    @GetMapping("/getcover/{coverName}")
    public Covers getCoverById(@PathVariable String coverName) {
        return insuranceService.getCoverById(coverName);
    }

    @GetMapping("/allcovers")
    public List<Covers> getAllCovers() {
        return insuranceService.getAllCovers();
    }

    @PutMapping("/updatecover")
    public void updateCover(@RequestBody Covers cover) {
    	insuranceService.updateCover(cover);
    }
    
    @PutMapping("/denypolicypurchase")
    public void denyPolicyPurchase(@RequestBody PolicyPurchase purchase) {
    	System.out.println(purchase);
    	insuranceService.denyPolicyPurchase(purchase);
    }
    
      //Users
    
    @PostMapping("/adduser")
    public void addUser(@RequestBody Users user) {
    	insuranceService.addUser(user);
    }

    @DeleteMapping("/deleteuser/{userId}")
    public void deleteUser(@PathVariable Integer userId) {
    	insuranceService.deleteUser(userId);
    }

    @GetMapping("/getuser/{userId}")
    public Users getUserById(@PathVariable Integer userId) {
        return insuranceService.getUserById(userId);
    }

    @GetMapping("/allusers")
    public List<Users> getAllUsers() {
        return insuranceService.getAllUsers();
    }

    @PutMapping("/updateuser")
    public void updateUser(@RequestBody Users user) {
    	insuranceService.updateUser(user);
    }
    
    //Update policy purchase 
    @PutMapping("/updatepolicypurchase")
    public void updatePolicyPurchase(@RequestBody PolicyPurchase purchase) {
    	System.out.println(purchase);
    	insuranceService.updatePolicyPurchase(purchase);
    }
    
    //For Login
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        System.out.println(loginRequest);
    	LoginResponse loginResponse = insuranceService.login(loginRequest);
        
        if (loginResponse.getToken() != null) {
            return new ResponseEntity<>(loginResponse, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(loginResponse, HttpStatus.UNAUTHORIZED);
        }
    }
    
    
}
