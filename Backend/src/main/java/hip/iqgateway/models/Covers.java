package hip.iqgateway.models;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;


@Entity
@Table(name = "COVERS")
public class Covers {
    @Id
    @Column(name = "COVER_NAME")
    private String coverName;

    @Column(name = "COVER_DESC")
    private String coverDesc;

    public Covers() {
        super();
    }

    public Covers(String coverName, String coverDesc) {
        super();
        this.coverName = coverName;
        this.coverDesc = coverDesc;
    }

    public String getCoverName() {
        return coverName;
    }

    public void setCoverName(String coverName) {
        this.coverName = coverName;
    }

    public String getCoverDesc() {
        return coverDesc;
    }

    public void setCoverDesc(String coverDesc) {
        this.coverDesc = coverDesc;
    }
    
    
}
