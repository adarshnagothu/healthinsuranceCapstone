package hip.iqgateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import hip.iqgateway.serviceimpl.InsuranceServiceImpl;

@SpringBootApplication
public class HealthInsuranceApplication {

	public static void main(String[] args) {
		SpringApplication.run(HealthInsuranceApplication.class, args);
		System.out.println(new InsuranceServiceImpl().generateRandomPassword());
	}

}
