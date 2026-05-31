package com.example.dietplanner.repository;

import com.example.dietplanner.entity.Feedback;
import com.example.dietplanner.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    
    // ✅ EXISTING METHODS (PERFECT!)
    List<Feedback> findAllByOrderByDateDesc();
    List<Feedback> findByPatientIdOrderByDateDesc(Long patientId);
    List<Feedback> findByRepliedFalseOrderByDateAsc();
    
    // ✅ EXISTING QUERY (PERFECT!)
    @Query("SELECT f FROM Feedback f WHERE f.patientId = :patientId AND f.replied = true")
    List<Feedback> findByPatientIdAndRepliedTrue(@Param("patientId") Long patientId);
    
    // 🔥 NEW! PATIENT NOTIFICATION - UNREAD DOCTOR REPLIES (PERFECT!)
    @Query("SELECT f FROM Feedback f WHERE f.patientId = :patientId AND f.replied = true AND f.read = false")
    List<Feedback> findByPatientIdAndRepliedTrueAndReadFalse(@Param("patientId") Long patientId);
    
    // 🔥 ADMIN DASHBOARD - PATIENTS WITH UNREAD NOTIFICATIONS (PERFECT!)
    @Query("SELECT f.patientId, p.name, p.phone, COUNT(f) " +
           "FROM Feedback f JOIN Patient p ON f.patientId = p.id " +
           "WHERE f.replied = true AND f.read = false " +
           "GROUP BY f.patientId, p.name, p.phone")
    List<Object[]> findPatientsWithUnreadFeedbacks();
    
    // 🔥 DOCTOR DASHBOARD - UNREAD PATIENT FEEDBACKS (PERFECT!)
    @Query("SELECT f FROM Feedback f WHERE f.replied = false ORDER BY f.date ASC")
    List<Feedback> findUnreadPatientFeedbacks();
}
