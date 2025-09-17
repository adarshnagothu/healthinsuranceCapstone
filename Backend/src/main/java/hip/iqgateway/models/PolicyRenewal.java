package hip.iqgateway.models;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

import lombok.Data;


@Entity
@Table(name = "POLICY_RENEWAL")
public class PolicyRenewal {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "policy_renewal_id_seq")
    @SequenceGenerator(name = "policy_renewal_id_seq", sequenceName = "policy_renewal_id_seq", allocationSize = 1)
    @Column(name = "POLICY_RENEWAL_ID")
    private Integer policyRenewalId;

    @ManyToOne
    @JoinColumn(name = "POLICY_PURCHASE_ID", referencedColumnName = "POLICY_PURCHASE_ID")
    private PolicyPurchase policyPurchase;

    @Column(name = "POLICY_NAME")
    private String policyName;

    @Column(name = "SUM_ASSURED")
    private Integer sumAssured;

    @Column(name = "PREMIUM_AMOUNT")
    private Integer premiumAmount;

   

    @Column(name = "RENEWAL_PERIOD")
    private Date renewalPeriod;

    @Column(name = "RENEWAL_DATE")
    private Date renewalDate = new Date();

    @Column(name = "RENEWAL_AMOUNT")
    private Integer renewalAmount;

    public PolicyRenewal() {
        super();
    }

    public PolicyRenewal(Integer policyRenewalId, PolicyPurchase policyPurchase, String policyName, Integer sumAssured, Integer premiumAmount,  Date renewalPeriod, Date renewalDate, Integer renewalAmount) {
        super();
        this.policyRenewalId = policyRenewalId;
        this.policyPurchase = policyPurchase;
        this.policyName = policyName;
        this.sumAssured = sumAssured;
        this.premiumAmount = premiumAmount;
        
        this.renewalPeriod = renewalPeriod;
        this.renewalDate = renewalDate;
        this.renewalAmount = renewalAmount;
    }

	public Integer getPolicyRenewalId() {
		return policyRenewalId;
	}

	public void setPolicyRenewalId(Integer policyRenewalId) {
		this.policyRenewalId = policyRenewalId;
	}

	public PolicyPurchase getPolicyPurchase() {
		return policyPurchase;
	}

	public void setPolicyPurchase(PolicyPurchase policyPurchase) {
		this.policyPurchase = policyPurchase;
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

	

	public Date getRenewalPeriod() {
		return renewalPeriod;
	}

	public void setRenewalPeriod(Date renewalPeriod) {
		this.renewalPeriod = renewalPeriod;
	}

	public Date getRenewalDate() {
		return renewalDate;
	}

	public void setRenewalDate(Date renewalDate) {
		this.renewalDate = renewalDate;
	}

	public Integer getRenewalAmount() {
		return renewalAmount;
	}

	public void setRenewalAmount(Integer renewalAmount) {
		this.renewalAmount = renewalAmount;
	}

    
}