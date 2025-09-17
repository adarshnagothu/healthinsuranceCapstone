package hip.iqgateway.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import hip.iqgateway.models.Policy;

@Repository
public interface PolicyRepository extends JpaRepository<Policy, String> {
}