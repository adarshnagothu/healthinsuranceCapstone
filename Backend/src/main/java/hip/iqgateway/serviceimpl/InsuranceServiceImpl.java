package hip.iqgateway.serviceimpl;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.passay.CharacterRule;
import org.passay.EnglishCharacterData;
import org.passay.PasswordGenerator;
import org.passay.Rule;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import hip.iqgateway.dto.LoginRequest;
import hip.iqgateway.dto.LoginResponse;
import hip.iqgateway.models.Covers;
import hip.iqgateway.models.Policy;
import hip.iqgateway.models.PolicyPurchase;
import hip.iqgateway.models.Users;
import hip.iqgateway.repository.CoversRepository;
import hip.iqgateway.repository.PolicyPurchaseRepository;
import hip.iqgateway.repository.PolicyRepository;
import hip.iqgateway.repository.UsersRepository;
import hip.iqgateway.service.InsuranceService;

@Service
public class InsuranceServiceImpl implements InsuranceService {
	
	@Autowired
    private PolicyRepository policyRepository;
	
	@Autowired
    private CoversRepository coverRepository;
	
	@Autowired
    private UsersRepository userRepository;
	
	@Autowired
    private PolicyPurchaseRepository policyPurchaseRepository;
	
	@Autowired
    private UsersRepository usersRepository;
	
	//Policy
	
	 @Override
	    public List<Policy> getAllPolicies() {
	        List<Policy> policyList = new ArrayList<>();
	        policyRepository.findAll().forEach(policyList::add);
	        return policyList;
	    }

	    @Override
	    public Policy getPolicyById(String policyId) {
	        return policyRepository.findById(policyId).orElse(null);
	    }

	    @Override
	    public void addPolicy(Policy policy) {
	        policyRepository.save(policy);
	    }

	    @Override
	    public void deletePolicy(String policyId) {
	        policyRepository.deleteById(policyId);
	    }

	    @Override
	    public void updatePolicy(Policy policy) {
	        policyRepository.save(policy);
	    }
	    
	    //Covers
	    
	    @Override
	    public List<Covers> getAllCovers() {
	        List<Covers> coverList = new ArrayList<>();
	        coverRepository.findAll().forEach(coverList::add);
	        return coverList;
	    }

	    @Override
	    public Covers getCoverById(String coverName) {
	        return coverRepository.findById(coverName).orElse(null);
	    }

	    @Override
	    public void addCover(Covers cover) {
	        coverRepository.save(cover);
	    }

	    @Override
	    public void deleteCover(String coverName) {
	        coverRepository.deleteById(coverName);
	    }

	    @Override
	    public void updateCover(Covers cover) {
	        coverRepository.save(cover);
	    }
	    
	    //Users
	    
	    @Override
	    public List<Users> getAllUsers() {
	        List<Users> userList = new ArrayList<>();
	        userRepository.findAll().forEach(userList::add);
	        return userList;
	    }

	    @Override
	    public Users getUserById(Integer userId) {
	        return userRepository.findById(userId).orElse(null);
	    }

	    @Override
	    public void addUser(Users user) {
	        userRepository.save(user);
	    }

	    @Override
	    public void deleteUser(Integer userId) {
	        userRepository.deleteById(userId);
	    }

	    @Override
	    public void updateUser(Users user) {
	        userRepository.save(user);
	    }
	    
	    //For Login 
	    @Override
	   
	    	public LoginResponse login(LoginRequest loginRequest) {
	            Users user = usersRepository.findByCustomerIdAndPassword(loginRequest.getCustomerId(), loginRequest.getPassword());
	            LoginResponse loginResponse = new LoginResponse();
	            System.out.println(user);
	            if (user != null) {
	                // Generate a token or perform other login-related tasks
	                String token = generateToken(user);
	                loginResponse.setMessage("Login successful");
	                loginResponse.setToken(token);
	            } else {
	                loginResponse.setMessage("Invalid credentials");
	            }
	            return loginResponse;
	        }

	       

	    private String generateToken(Users user) {
	        // Implement token generation logic here
	        return "generated_token";
	    }
	    
	    //For Password
	    
	    public String generateRandomPassword() {
	        List<CharacterRule> rules = Arrays.asList(
	            new CharacterRule(EnglishCharacterData.UpperCase, 1),
	            new CharacterRule(EnglishCharacterData.LowerCase, 1), 
	            new CharacterRule(EnglishCharacterData.Digit, 1)
	        );
	        PasswordGenerator generator = new PasswordGenerator();
	        String password = generator.generatePassword(8, rules);
	        return password;
	    }
	    
	    //Updating PolicyPurchase
	    @Override
	    public void updatePolicyPurchase(PolicyPurchase purchase) {
	    	
	        policyPurchaseRepository.save(purchase);
	        Users user = new Users();
	        user.setCustomer(purchase.getCustomer());
	        user.setUsersId(purchase.getCustomer().getCustomerId());
	        user.setPassword(generateRandomPassword());
	        userRepository.save(user);
	    }
	    
	    @Override
	    public void denyPolicyPurchase(PolicyPurchase purchase) {
	        policyPurchaseRepository.save(purchase);
	    }
	}
	

