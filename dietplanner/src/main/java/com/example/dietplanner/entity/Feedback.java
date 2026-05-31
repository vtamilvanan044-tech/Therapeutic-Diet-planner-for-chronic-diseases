package com.example.dietplanner.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedbacks")
public class Feedback {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "patient_id", nullable = false)
    private Long patientId;
    
    @Column(nullable = false)
    private String patientName;
    
    @Column(columnDefinition = "TEXT")
    private String message;
    
    @Column(columnDefinition = "TEXT")
    private String reply;
    
    private Boolean replied = false;
    
    // 🔥 NEW FIELD - DOCTOR REPLY READ STATUS (🔔 RED BELL KU!)
    @Column(name = "read_status", nullable = false)
    private boolean read = false;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime date;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime replyDate;
    
    // Constructors
    public Feedback() {
        this.date = LocalDateTime.now();
    }
    
    // ✅ FIXED GETTERS & SETTERS
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }
    
    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public String getReply() { return reply; }
    public void setReply(String reply) { this.reply = reply; }
    
    public Boolean getReplied() { return replied; }
    public void setReplied(Boolean replied) { this.replied = replied; }
    
    // 🔥 NEW READ STATUS GETTERS/SETTERS
    public boolean isRead() { 
        return read; 
    }
    
    public void setRead(boolean read) { 
        this.read = read; 
    }
    
    public LocalDateTime getDate() { return date; }
    public void setDate(LocalDateTime date) { this.date = date; }
    
    public LocalDateTime getReplyDate() { return replyDate; }
    public void setReplyDate(LocalDateTime replyDate) { this.replyDate = replyDate; }
    
    // 🔥 OVERRIDE toString() - DEBUG KU USEFUL
    @Override
    public String toString() {
        return "Feedback{" +
                "id=" + id +
                ", patientId=" + patientId +
                ", patientName='" + patientName + '\'' +
                ", replied=" + replied +
                ", read=" + read +
                ", date=" + date +
                '}';
    }

	public boolean isReplied() {
		// TODO Auto-generated method stub
		return false;
	}

	public void setRepliedAt(LocalDateTime now) {
		// TODO Auto-generated method stub
		
	}

	public Object getRepliedAt() {
		// TODO Auto-generated method stub
		return null;
	}
}
