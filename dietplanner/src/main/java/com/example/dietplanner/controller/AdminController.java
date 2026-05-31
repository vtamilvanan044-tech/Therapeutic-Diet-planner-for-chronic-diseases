package com.example.dietplanner.controller;

import com.example.dietplanner.entity.Feedback;

import com.example.dietplanner.entity.Patient;
import com.example.dietplanner.repository.PatientRepository;
import com.example.dietplanner.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {
    
    @Autowired
    private AdminService adminService;
    
    // ✅ ADMIN LOGIN (admin/admin123)
    @PostMapping("/login")
    public ResponseEntity<?> adminLogin(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        
        Map<String, String> result = adminService.adminLogin(username, password);
        return ResponseEntity.ok(result);
    }
    
    // ✅ ALL PATIENTS LIST
    @GetMapping("/patients")
    public ResponseEntity<?> getAllPatients() {
        List<Patient> patients = adminService.getAllPatients();
        return ResponseEntity.ok(Map.of(
            "status", "success",
            "data", patients,
            "total", patients.size()
        ));
    }
    
   
 // 🔥 TOP la இந்த 2 lines add pannunga
    @Autowired
    private PatientRepository patientRepository;  // Import pannunga

    @GetMapping("/feedbacks")
    public ResponseEntity<?> getAllFeedbacks() {
        try {
            List<Feedback> feedbacks = adminService.getAllFeedbacks();
            
            List<Map<String, Object>> formattedFeedbacks = feedbacks.stream().map(fb -> {
                Map<String, Object> data = new HashMap<>();
                
                // 🔥 REAL PATIENT NAME FETCH - 5 LINES மட்டும்!
                String patientName = fb.getPatientName();  // Fallback
                Optional<Patient> patient = patientRepository.findById(fb.getPatientId());
                if (patient.isPresent()) {
                    patientName = patient.get().getName();  // Ravi Kumar, செல்வி
                }
                
                data.put("id", fb.getId());
                data.put("patientId", fb.getPatientId());
                data.put("patientName", patientName);  // ✅ REAL NAME!
                data.put("message", fb.getMessage());
                data.put("reply", fb.getReply());
                data.put("replied", fb.isReplied());
                data.put("read", fb.isRead());
                data.put("date", fb.getDate());
                data.put("repliedAt", fb.getRepliedAt());
                return data;
            }).collect(Collectors.toList());
            
            return ResponseEntity.ok(Map.of(
                "status", "success",
                "data", formattedFeedbacks,
                "unreplied", formattedFeedbacks.stream().filter(f -> !(Boolean)f.get("replied")).count()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", e.getMessage()));
        }
    }

    // 🔥 FEEDBACK REPLY - PATIENT RED BELL TRIGGER!
    @PostMapping("/feedback-reply")
    public ResponseEntity<?> replyFeedback(@RequestBody Map<String, Object> request) {
        try {
            Long feedbackId = Long.valueOf(request.get("feedbackId").toString());
            String reply = (String) request.get("reply");
            
            Feedback updatedFeedback = adminService.replyFeedback(feedbackId, reply);
            
            return ResponseEntity.ok(Map.of(
                "status", "success",
                "message", "✅ Reply sent! Patient app la 🔔 RED BELL kanum!",
                "data", updatedFeedback
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                "status", "error",
                "message", "❌ " + e.getMessage()
            ));
        }
    }
    
    // ✅ DASHBOARD ANALYTICS
    @GetMapping("/analytics")
    public ResponseEntity<?> getAnalytics() {
        Map<String, Object> analytics = adminService.getAnalytics();
        return ResponseEntity.ok(Map.of(
            "status", "success",
            "data", analytics
        ));
    }
    
    // ✅ RECENT PATIENTS
    @GetMapping("/recent-patients")
    public ResponseEntity<?> getRecentPatients() {
        Map<String, Object> result = adminService.getRecentPatients(7);
        return ResponseEntity.ok(Map.of(
            "status", "success",
            "data", result
        ));
    }
    
    // ✅ PATIENTS WITH UNREAD NOTIFICATIONS
    @GetMapping("/patients-notifications")
    public ResponseEntity<?> getPatientsWithUnreadNotifications() {
        List<Map<String, Object>> patients = adminService.getPatientsWithUnreadNotifications();
        return ResponseEntity.ok(Map.of(
            "status", "success",
            "data", patients,
            "total", patients.size()
        ));
    }
}
