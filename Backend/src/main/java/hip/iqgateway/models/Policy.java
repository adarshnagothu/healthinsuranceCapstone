package hip.iqgateway.models;

import java.util.Date;
import java.util.HashSet;
import java.util.Set;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.JoinTable;
import javax.persistence.ManyToMany;
import javax.persistence.ManyToOne;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

import org.hibernate.annotations.GenericGenerator;

import lombok.Data;


@Entity
@Table(name = "POLICY")
public class Policy {
    @Id
//    @GeneratedValue(generator = "custom-generator")
//    @GenericGenerator(name = "custom-generator", strategy = "hip.iqgateway.util.CustomStringIdGenerator")
    @Column(name = "POLICY_ID")
    private String policyId;

    @Column(name = "POLICY_NAME")
    private String policyName;

    @Column(name = "SUM_ASSURED")
    private Integer sumAssured;

    @Column(name = "PREMIUM_AMOUNT")
    private Integer premiumAmount;

    @Column(name = "VALIDITY_PERIOD")
    private Date validityPeriod;

    @ManyToMany
    @JoinTable(
        name = "POLICY_COVERS",
        joinColumns = @JoinColumn(name = "POLICY_ID"),
        inverseJoinColumns = @JoinColumn(name = "COVER_NAME")
    )
    private Set<Covers> covers = new HashSet<>();

    public Policy() {
        super();
    }

    public Policy(String policyId, String policyName, Integer sumAssured, Integer premiumAmount, Date validityPeriod, Covers coverName) {
        super();
        this.policyId = policyId;
        this.policyName = policyName;
        this.sumAssured = sumAssured;
        this.premiumAmount = premiumAmount;
        this.validityPeriod = validityPeriod;
        this.covers = covers;
    }

    public String getPolicyId() {
        return policyId;
    }

    public void setPolicyId(String policyId) {
        this.policyId = policyId;
    }

    public String getPolicyName() {
        return policyName;
    }

    public void setPolicyName(String policyName) {
        this.policyName = policyName;
    }

    public Integer getSumAssured() {
        return sumAssured;
    }

    public void setSumAssured(Integer sumAssured) {
        this.sumAssured = sumAssured;
    }

    public Integer getPremiumAmount() {
        return premiumAmount;
    }

    public void setPremiumAmount(Integer premiumAmount) {
        this.premiumAmount = premiumAmount;
    }

    public Date getValidityPeriod() {
        return validityPeriod;
    }

    public void setValidityPeriod(Date validityPeriod) {
        this.validityPeriod = validityPeriod;
    }

	public Set<Covers> getCovers() {
		return covers;
	}
 
	public void setCovers(Set<Covers> covers) {
		this.covers = covers;
	}

	@Override
	public String toString() {
		return "Policy [policyId=" + policyId + ", policyName=" + policyName + ", sumAssured=" + sumAssured
				+ ", premiumAmount=" + premiumAmount + ", validityPeriod=" + validityPeriod + ", covers=" + covers
				+ "]";
	}
	
}


