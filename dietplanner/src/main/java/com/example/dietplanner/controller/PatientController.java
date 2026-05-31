package com.example.dietplanner.controller;

import com.example.dietplanner.entity.Feedback;
import com.example.dietplanner.entity.Patient;
import com.example.dietplanner.repository.FeedbackRepository;
import com.example.dietplanner.repository.PatientRepository;
import com.example.dietplanner.service.PatientService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/patient")
@CrossOrigin(origins = "http://localhost:3000")
public class PatientController {

    @Autowired
    private PatientService patientService;

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private PatientRepository patientRepository;

    @GetMapping("/{id}/feedbacks")
    public ResponseEntity<Map<String, Object>> getPatientFeedbacks(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            Optional<Patient> patientOpt = patientRepository.findById(id);
            if (patientOpt.isEmpty()) {
                response.put("status", "error");
                response.put("message", "Patient not found");
                return ResponseEntity.badRequest().body(response);
            }

            Patient patient = patientOpt.get();
            List<Feedback> feedbacks = feedbackRepository.findByPatientIdOrderByDateDesc(id);

            Map<String, Object> patientInfo = new HashMap<>();
            patientInfo.put("patientId", patient.getId());
            patientInfo.put("patientName", patient.getName());
            patientInfo.put("patientPhone", patient.getPhone());
            patientInfo.put("totalFeedbacks", feedbacks.size());

            response.put("status", "success");
            response.put("patientInfo", patientInfo);
            response.put("feedbacks", feedbacks);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/{id}/feedback")
    public ResponseEntity<Map<String, Object>> sendFeedback(@PathVariable Long id,
                                                            @RequestBody Map<String, String> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            Feedback feedback = new Feedback();
            feedback.setPatientId(id);
            feedback.setPatientName(data.get("patientName"));
            feedback.setMessage(data.get("message"));
            feedback.setReplied(false);
            feedback.setRead(false);
            feedback.setDate(LocalDateTime.now());

            Feedback saved = feedbackRepository.save(feedback);
            response.put("status", "success");
            response.put("message", "✅ Feedback sent successfully!");
            response.put("data", saved);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            response.put("status", "error");
            response.put("message", "❌ Feedback failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/feedback/{feedbackId}/reply")
    public ResponseEntity<Map<String, Object>> replyToFeedback(@PathVariable Long feedbackId,
                                                               @RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();
        try {
            Optional<Feedback> feedbackOpt = feedbackRepository.findById(feedbackId);
            if (feedbackOpt.isEmpty()) {
                response.put("status", "error");
                response.put("message", "Feedback not found");
                return ResponseEntity.badRequest().body(response);
            }

            Feedback feedback = feedbackOpt.get();
            feedback.setReply(request.get("reply"));
            feedback.setReplied(true);
            feedback.setRepliedAt(LocalDateTime.now());
            feedback.setRead(false);

            Feedback saved = feedbackRepository.save(feedback);

            System.out.println("📱 SMS WOULD BE SENT to patient: " + feedback.getPatientId()
                    + " - Reply: " + request.get("reply"));

            response.put("status", "success");
            response.put("message", "✅ Reply sent! SMS notification ready!");
            response.put("feedback", saved);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            response.put("status", "error");
            response.put("message", "❌ Reply failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/{id}/notifications")
    public ResponseEntity<Map<String, Object>> getNotifications(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Feedback> unreadReplies = feedbackRepository.findByPatientIdAndRepliedTrueAndReadFalse(id);

            response.put("status", "success");
            response.put("totalReplies", feedbackRepository.findByPatientIdAndRepliedTrue(id).size());
            response.put("unreadCount", unreadReplies.size());
            response.put("hasNewReplies", !unreadReplies.isEmpty());
            response.put("unreadReplies", unreadReplies);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/{id}/notifications/read")
    public ResponseEntity<Map<String, Object>> markAsRead(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Feedback> unread = feedbackRepository.findByPatientIdAndRepliedTrueAndReadFalse(id);
            int count = 0;

            for (Feedback feedback : unread) {
                feedback.setRead(true);
                feedbackRepository.save(feedback);
                count++;
            }

            response.put("status", "success");
            response.put("message", "✅ " + count + " notifications marked as read!");
            response.put("markedCount", count);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/{id}/diseases")
    public ResponseEntity<Map<String, Object>> saveDiseases(@PathVariable Long id,
                                                            @RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        try {
            Object diseasesObj = request.get("diseases");
            List<String> diseases = new ArrayList<>();
            Map<String, String> severities = new HashMap<>();

            System.out.println("🔍 RAW INPUT: " + diseasesObj);

            if (diseasesObj instanceof Map<?, ?> diseaseMap) {
                for (Object key : diseaseMap.keySet()) {
                    String diseaseId = key.toString();
                    diseases.add(diseaseId);

                    Object diseaseData = diseaseMap.get(diseaseId);
                    if (diseaseData instanceof Map<?, ?> severityData) {
                        String severity = (String) severityData.get("severity");
                        if (severity != null) {
                            severities.put(diseaseId, severity);
                        }
                    }
                }
            }

            System.out.println("🌟 Patient " + id + " → Diseases: " + diseases + " | Severities: " + severities);

            Optional<Patient> patientOpt = patientRepository.findById(id);
            if (patientOpt.isPresent()) {
                Patient patient = patientOpt.get();
                patient.setDiseases(diseases);

                if (!severities.isEmpty()) {
                    String severityString = severities.values().stream().collect(Collectors.joining(","));
                    patient.setSeverities(severityString);
                }

                patient.setEnrolled(true);
                patientRepository.save(patient);

                response.put("status", "success");
                response.put("message", "✅ " + diseases.size() + " diseases saved!");
                response.put("diseases", patient.getDiseases());
                response.put("severities", patient.getSeverities());
                return ResponseEntity.ok(response);
            }

            response.put("status", "error");
            response.put("message", "Patient not found");
            return ResponseEntity.badRequest().body(response);

        } catch (Exception e) {
            e.printStackTrace();
            response.put("status", "error");
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/foods")
    public ResponseEntity<List<Map<String, Object>>> getFoods(@RequestParam String ageGroup,
                                                              @RequestParam String diseases,
                                                              @RequestParam(defaultValue = "all") String mealTime) {
        List<String> diseaseList = Arrays.asList(diseases.split(","));
        List<Map<String, Object>> foods = patientService.getSmartFoods(ageGroup, diseaseList, mealTime);
        return ResponseEntity.ok(foods);
    }

    @GetMapping("/{phone}")
    public ResponseEntity<Map<String, Object>> getPatientByPhone(@PathVariable String phone) {
        Map<String, Object> response = new HashMap<>();
        try {
            Optional<Patient> patientOpt = patientRepository.findByPhone(phone);
            if (patientOpt.isPresent()) {
                Patient patient = patientOpt.get();
                response.put("status", "success");
                response.put("data", buildPatientData(patient));
                return ResponseEntity.ok(response);
            }

            response.put("status", "error");
            response.put("message", "Patient not found");
            return ResponseEntity.status(404).body(response);

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/save")
    public ResponseEntity<Map<String, Object>> savePatient(@RequestBody Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            String phone = (String) data.get("phone");

            Optional<Patient> existing = patientRepository.findByPhone(phone);
            if (existing.isPresent()) {
                response.put("status", "error");
                response.put("message", "Phone already registered!");
                return ResponseEntity.status(409).body(response);
            }

            Patient patient = new Patient();
            patient.setName((String) data.get("name"));
            patient.setPhone(phone);
            patient.setAge(Integer.parseInt((String) data.get("age")));
            patient.setGender((String) data.get("gender"));
            patient.setHeight(Double.parseDouble((String) data.get("height")));
            patient.setWeight(Double.parseDouble((String) data.get("weight")));
            patient.setUsername(phone);
            patient.setCreatedAt(LocalDateTime.now());
            patient.setEnrolled(true);

            Patient saved = patientService.savePatient(patient);
            response.put("status", "success");
            response.put("message", "✅ Patient saved!");
            response.put("data", saved);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    private String extractToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (token.startsWith("user-jwt-") || token.startsWith("patient-jwt-")) {
                return token;
            }
        }
        return null;
    }

    private Optional<Patient> resolvePatientFromToken(String token) {
        try {
            if (token == null) {
                return Optional.empty();
            }

            if (token.startsWith("patient-jwt-")) {
                Long patientId = Long.parseLong(token.replace("patient-jwt-", ""));
                return patientRepository.findById(patientId);
            }

            if (token.startsWith("user-jwt-")) {
                String userValue = token.replace("user-jwt-", "");

                Optional<Patient> byUsername = patientRepository.findByUsername(userValue);
                if (byUsername.isPresent()) {
                    return byUsername;
                }

                Optional<Patient> byPhone = patientRepository.findByPhone(userValue);
                if (byPhone.isPresent()) {
                    return byPhone;
                }

                try {
                    Long maybePatientId = Long.parseLong(userValue);
                    return patientRepository.findById(maybePatientId);
                } catch (NumberFormatException ignored) {
                }
            }

            return Optional.empty();

        } catch (Exception e) {
            e.printStackTrace();
            return Optional.empty();
        }
    }

    private Map<String, Object> buildPatientData(Patient patient) {
        Map<String, Object> patientData = new HashMap<>();
        patientData.put("id", patient.getId());
        patientData.put("name", patient.getName());
        patientData.put("phone", patient.getPhone());
        patientData.put("age", patient.getAge());
        patientData.put("gender", patient.getGender());
        patientData.put("height", patient.getHeight());
        patientData.put("weight", patient.getWeight());
        patientData.put("enrolled", patient.isEnrolled());
        patientData.put("diseases", patient.getDiseases());
        patientData.put("severities", patient.getSeverities());
        return patientData;
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> getEnrollmentStatus(HttpServletRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            String token = extractToken(request);
            Optional<Patient> patientOpt = resolvePatientFromToken(token);

            if (patientOpt.isPresent()) {
                Patient patient = patientOpt.get();
                response.put("status", "success");
                response.put("isEnrolled", patient.isEnrolled());
                response.put("patientId", patient.getId());
                response.put("data", buildPatientData(patient));
                return ResponseEntity.ok(response);
            }

            response.put("status", "error");
            response.put("message", "Patient not found");
            return ResponseEntity.status(404).body(response);

        } catch (Exception e) {
            e.printStackTrace();
            response.put("status", "error");
            response.put("message", "Status fetch failed");
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<Map<String, Object>> getProfile(HttpServletRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            String token = extractToken(request);

            if (token == null) {
                response.put("status", "error");
                response.put("message", "Token missing or invalid");
                return ResponseEntity.status(401).body(response);
            }

            Optional<Patient> patientOpt = resolvePatientFromToken(token);

            if (patientOpt.isEmpty()) {
                response.put("status", "error");
                response.put("message", "Patient not found");
                return ResponseEntity.status(404).body(response);
            }

            Patient patient = patientOpt.get();
            response.put("status", "success");
            response.put("data", buildPatientData(patient));

            System.out.println("✅ PROFILE: " + patient.getName());
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            response.put("status", "error");
            response.put("message", "Profile fetch failed");
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<Patient>> getAllPatients() {
        return ResponseEntity.ok(patientService.getAllPatients());
    }
}