package com.example.dietplanner.service;

import com.example.dietplanner.entity.*;
import com.example.dietplanner.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*; 
import java.net.URLEncoder;
@Service
public class AdminService {
    
    @Autowired
    private PatientRepository patientRepository;
    
   
    
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    // ✅ AdminLogin.js - Perfect
    public Map<String, String> adminLogin(String username, String password) {
        Map<String, String> response = new HashMap<>();
        if ("admin".equals(username) && "admin123".equals(password)) {
            response.put("status", "success");
            response.put("message", "Login successful");
            response.put("token", "admin-jwt-token-123");
        } else {
            response.put("status", "error");
            response.put("message", "Invalid credentials");
        }
        return response;
    }
    
    // ✅ All other methods PERFECT - NO CHANGE
    public List<Patient> getAllPatients() {
        return patientRepository.findAllByOrderByCreatedAtDesc();
    }
    
   
    
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepository.findAllByOrderByDateDesc();
    }
    
    // 🔥 FIXED! SMS REMOVE - APP NOTIFICATION MATTUM!
    public Feedback replyFeedback(Long feedbackId, String reply) {
        Feedback feedback = feedbackRepository.findById(feedbackId)
            .orElseThrow(() -> new RuntimeException("Feedback not found"));
        
        feedback.setReply(reply);
        feedback.setReplied(true);
        feedback.setRead(false);  // 🔥 🔔 RED BELL KU IDHU THANN!
        feedback.setReplyDate(LocalDateTime.now());
        
        Feedback savedFeedback = feedbackRepository.save(feedback);
        
        // 🔥 NO SMS - APP LA RED BELL KANUM!
        System.out.println("🔔 Patient ID: " + feedback.getPatientId() + " ku RED BELL notification poyiduchu!");
        
        return savedFeedback;
    }
    
    // 🔥 SMS METHODS DELETE PANNITEN - NO NEED!
    // sendReplyNotification() - DELETE
    // sendSMS() - DELETE
    
    // ✅ Other methods perfect - no change
    public List<Map<String, Object>> getPatientsWithUnreadNotifications() {
        List<Object[]> results = feedbackRepository.findPatientsWithUnreadFeedbacks();
        List<Map<String, Object>> patients = new ArrayList<>();
        
        for (Object[] row : results) {
            Map<String, Object> patientData = new HashMap<>();
            patientData.put("patientId", (Long) row[0]);
            patientData.put("patientName", (String) row[1]);
            patientData.put("phone", row[2] != null ? (String) row[2] : "N/A");
            patientData.put("unreadCount", ((Number) row[3]).longValue());
            patients.add(patientData);
        }
        return patients;
    }
    
    public Map<String, Object> getAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        
        analytics.put("totalPatients", patientRepository.count());
        List<Patient> diabetesPatients = patientRepository.findByDiseasesContaining("DIABETES");
        List<Patient> bpPatients = patientRepository.findByDiseasesContaining("BP");
        analytics.put("diabetesCount", diabetesPatients.size());
        analytics.put("bpCount", bpPatients.size());
        analytics.put("avgCompliance", calculateAverageCompliance());
        analytics.put("totalFeedbacks", feedbackRepository.count());
        analytics.put("unrepliedFeedbacks", feedbackRepository.findByRepliedFalseOrderByDateAsc().size());
        analytics.put("patientsWithNotifications", getPatientsWithUnreadNotifications().size());
        
        return analytics;
    }
    
    public Map<String, Object> getRecentPatients(int days) {
        Map<String, Object> result = new HashMap<>();
        List<Patient> recentPatients = patientRepository.findAllByOrderByCreatedAtDesc();
        if (recentPatients.size() > 10) {
            recentPatients = recentPatients.subList(0, 10);
        }
        result.put("patients", recentPatients);
        result.put("count", recentPatients.size());
        result.put("days", days);
        return result;
    }
    
    private Double calculateAverageCompliance() {
        List<Patient> allPatients = patientRepository.findAll();
        if (allPatients.isEmpty()) return 0.0;
        
        double totalCompliance = 0;
        for (Patient patient : allPatients) {
           
        }
        return totalCompliance / allPatients.size();
    }
}
