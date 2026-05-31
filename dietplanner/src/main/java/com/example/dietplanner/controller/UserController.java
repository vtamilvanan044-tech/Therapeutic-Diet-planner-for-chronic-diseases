package com.example.dietplanner.controller;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.dietplanner.entity.User;
import com.example.dietplanner.service.UserService;
// ✅ MISSING IMPORT ADDED
import com.example.dietplanner.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    
    @Autowired private UserService userService;
    @Autowired private UserRepository userRepository; // ✅ FIXED
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> data) {
        try {
            System.out.println("📥 Register data received: " + data); // Debug
            
            User user = new User();
            user.setUsername(data.get("username"));
            user.setEmail(data.get("email"));
            user.setPassword(data.get("password")); // TODO: Hash pannunga
            user.setCreatedAt(LocalDateTime.now());
            
            User saved = userService.saveUser(user);
            System.out.println("✅ User saved with ID: " + saved.getId()); // Debug
            
            return ResponseEntity.ok(Map.of(
                "status", "success", 
                "message", "Registration successful!",
                "userId", saved.getId()
            ));
        } catch (Exception e) {
            System.err.println("❌ Registration error: " + e.getMessage()); // Debug
            e.printStackTrace();
            return ResponseEntity.badRequest()
                .body(Map.of("status", "error", "message", e.getMessage()));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> data) {
        System.out.println("🔐 Login attempt: " + data.get("username"));
        
        String username = data.get("username");
        String password = data.get("password");
        
        // 1️⃣ USER NOT FOUND → 404 (First time)
        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(404)  // 🔥 FIRST TIME REGISTER!
                .body(Map.of("message", "User not found"));
        }
        
        User user = userOpt.get();
        
        // 2️⃣ WRONG PASSWORD → 401 (CRITICAL FIX!)
        if (!user.getPassword().equals(password)) {
            return ResponseEntity.status(401)  // 🔥 INVALID CREDENTIALS!
                .body(Map.of("message", "Invalid username/password"));
        }
        
        // 3️⃣ SUCCESS → Token
        return ResponseEntity.ok(Map.of(
            "status", "success",
            "token", "user-jwt-" + user.getId(),
            "userId", user.getId()
        ));
    }
}
