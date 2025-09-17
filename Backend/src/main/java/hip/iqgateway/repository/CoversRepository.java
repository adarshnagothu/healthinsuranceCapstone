package hip.iqgateway.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import hip.iqgateway.models.Covers;

@Repository
public interface CoversRepository extends JpaRepository<Covers, String> {
}
