package hip.iqgateway.dto;

public class LoginRequest {
	
	private Integer customerId;
    private String password;

    
    public LoginRequest() {}


	public LoginRequest(Integer customerId, String password) {
		super();
		this.customerId = customerId;
		this.password = password;
	}


	public Integer getCustomerId() {
		return customerId;
	}


	public void setCustomerId(Integer customerId) {
		this.customerId = customerId;
	}


	public String getPassword() {
		return password;
	}


	public void setPassword(String password) {
		this.password = password;
	}


	@Override
	public String toString() {
		return "LoginRequest [customerId=" + customerId + ", password=" + password + "]";
	}

    
   

}
