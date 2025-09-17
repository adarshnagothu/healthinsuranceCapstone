package hip.iqgateway.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import hip.iqgateway.models.PolicyRenewal;

@Repository
public interface PolicyRenewalRepository extends JpaRepository<PolicyRenewal, Integer> {
}
