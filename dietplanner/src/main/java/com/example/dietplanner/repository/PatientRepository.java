package com.example.dietplanner.repository;

import com.example.dietplanner.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
    
    // ✅ 1. Find patient by phone number
    Optional<Patient> findByPhone(String phone);
    
    // ✅ 2. Find patient by name (for login) - Case insensitive
    Optional<Patient> findByNameIgnoreCase(String name);
    
    // ✅ 3. Get all patients sorted by creation date
    List<Patient> findAllByOrderByCreatedAtDesc();
    
    // ✅ 4. Find patients by disease
    List<Patient> findByDiseasesContaining(String disease);
    
    // ✅ 5. Get latest patient (highest ID)
    Optional<Patient> findTopByOrderByIdDesc();
    
    // ✅ 6. Count patients by phone (check duplicates)
    int countByPhone(String phone);

	Optional<Patient> findByUsername(String username);

	Optional<Patient> findByEmail(String email);

	boolean existsByPhone(String phone);
}
