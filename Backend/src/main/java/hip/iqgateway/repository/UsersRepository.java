package hip.iqgateway.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import hip.iqgateway.models.Users;

@Repository
public interface UsersRepository extends JpaRepository<Users, Integer> {
	
	@Query("SELECT u FROM Users u WHERE u.customer.customerId = :customerId AND u.password = :password")
    Users findByCustomerIdAndPassword(@Param("customerId") Integer customerId, @Param("password") String password);
}
