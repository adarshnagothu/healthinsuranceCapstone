package hip.iqgateway.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import hip.iqgateway.models.PolicyDocument;

@Repository
public interface PolicyDocumentRepository extends JpaRepository<PolicyDocument, Integer> {
}
