package hip.iqgateway.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import hip.iqgateway.models.PolicyPurchase;

@Repository
public interface PolicyPurchaseRepository extends JpaRepository<PolicyPurchase, Integer> {
	
	@Query(value="select o from PolicyPurchase o where o.customer.customerId like :customerId")
	public List<PolicyPurchase> findpolicyPurchases(@Param("customerId")Integer customerId);
	
	
}
