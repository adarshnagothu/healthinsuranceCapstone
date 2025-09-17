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



@Entity
@Table(name = "POLICY_PURCHASE")
public class PolicyPurchase {
    
	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "policy_purchase_id_seq")
    @SequenceGenerator(name = "policy_purchase_id_seq", sequenceName = "policy_purchase_id_seq", allocationSize = 1)
    @Column(name = "POLICY_PURCHASE_ID")
    private Integer policyPurchaseId;

    @ManyToOne
    @JoinColumn(name = "POLICY_DOCUMENT_ID", referencedColumnName = "POLICY_DOCUMENT_ID")
    private PolicyDocument policyDocument;

    @ManyToOne
    @JoinColumn(name = "POLICY_ID", referencedColumnName = "POLICY_ID")
    private Policy policy;

    @ManyToOne
    @JoinColumn(name = "CUSTOMER_ID", referencedColumnName = "CUSTOMER_ID")
    private Customer customer;

    @Column(name = "POLICY_NAME")
    private String policyName;

    @Column(name = "SUM_ASSURED")
    private Integer sumAssured;

    @Column(name = "PREMIUM_AMOUNT")
    private Integer premiumAmount;

   

    @Column(name = "VALIDITY_PERIOD")
    private Date validityPeriod;

    @Column(name = "PURCHASE_DATE")
    private Date purchaseDate = new Date();
    
    @Column(name = "STATUS")
    private String status="Applied";

    public PolicyPurchase() {
        super();
    }

    public PolicyPurchase(Integer policyPurchaseId, PolicyDocument policyDocument, Policy policy, Customer customer, String policyName, Integer sumAssured, Integer premiumAmount,  Date validityPeriod, Date purchaseDate, String status) {
        super();
        this.policyPurchaseId = policyPurchaseId;
        this.policyDocument = policyDocument;
        this.policy = policy;
        this.customer = customer;
        this.policyName = policyName;
        this.sumAssured = sumAssured;
        this.premiumAmount = premiumAmount;
      
        this.validityPeriod = validityPeriod;
        this.purchaseDate = purchaseDate;
        this.status=status;
    }

	public Integer getPolicyPurchaseId() {
		return policyPurchaseId;
	}

	public void setPolicyPurchaseId(Integer policyPurchaseId) {
		this.policyPurchaseId = policyPurchaseId;
	}

	public PolicyDocument getPolicyDocument() {
		return policyDocument;
	}

	public void setPolicyDocument(PolicyDocument policyDocument) {
		this.policyDocument = policyDocument;
	}

	public Policy getPolicy() {
		return policy;
	}

	public void setPolicy(Policy policy) {
		this.policy = policy;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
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

	public Date getPurchaseDate() {
		return purchaseDate;
	}

	public void setPurchaseDate(Date purchaseDate) {
		this.purchaseDate = purchaseDate;
	}
	
	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	@Override
	public String toString() {
		return "PolicyPurchase [policyPurchaseId=" + policyPurchaseId + "staus"+this.status
				+ ", policy=" + policy + ", customer=" + customer + ", policyName=" + policyName + ", sumAssured="
				+ sumAssured + ", premiumAmount=" + premiumAmount + ", validityPeriod=" + validityPeriod
				+ ", purchaseDate=" + purchaseDate + "]";
	}

    
}
