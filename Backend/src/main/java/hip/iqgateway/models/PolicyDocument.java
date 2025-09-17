package hip.iqgateway.models;

import java.util.Arrays;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Lob;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

import lombok.Data;

@Data
@Entity
@Table(name = "POLICY_DOCUMENTS")
public class PolicyDocument {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "policy_document_id_seq")
    @SequenceGenerator(name = "policy_document_id_seq", sequenceName = "policy_document_id_seq", allocationSize = 1)
    @Column(name = "POLICY_DOCUMENT_ID")
    private Integer policyDocumentId;

    @Column(name = "DOCUMENT_FILE1")
    @Lob
    private byte[] documentFile1;

    @Column(name = "DOCUMENT_FILE2")
    @Lob
    private byte[] documentFile2;

    public PolicyDocument() {
        super();
    }

    public PolicyDocument(Integer policyDocumentId, byte[] documentFile1, byte[] documentFile2) {
        super();
        this.policyDocumentId = policyDocumentId;
        this.documentFile1 = documentFile1;
        this.documentFile2 = documentFile2;
    }

    public Integer getPolicyDocumentId() {
        return policyDocumentId;
    }

    public void setPolicyDocumentId(Integer policyDocumentId) {
        this.policyDocumentId = policyDocumentId;
    }

    public byte[] getDocumentFile1() {
        return documentFile1;
    }

    public void setDocumentFile1(byte[] documentFile1) {
        this.documentFile1 = documentFile1;
    }

    public byte[] getDocumentFile2() {
        return documentFile2;
    }

    public void setDocumentFile2(byte[] documentFile2) {
        this.documentFile2 = documentFile2;
    }

	@Override
	public String toString() {
		return "PolicyDocument [policyDocumentId=" + policyDocumentId + ", documentFile1="
				+ Arrays.toString(documentFile1) + ", documentFile2=" + Arrays.toString(documentFile2) + "]";
	}
    
}
