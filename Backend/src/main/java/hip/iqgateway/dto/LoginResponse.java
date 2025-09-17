package hip.iqgateway.dto;

public class LoginResponse {
	
	private String message;
    private String token;
    
	public LoginResponse() {
		super();
	}



	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public String getToken() {
		return token;
	}

	public void setToken(String token) {
		this.token = token;
	}

	@Override
	public String toString() {
		return "LoginResponse [message=" + message + ", token=" + token + "]";
	}
    

}
