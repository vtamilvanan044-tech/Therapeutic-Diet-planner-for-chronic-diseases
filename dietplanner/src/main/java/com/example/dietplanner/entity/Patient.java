package com.example.dietplanner.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name = "patients")
public class Patient {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    // 🔥 ALL EXISTING FIELDS (unchanged)...
    @Column(name = "phone", unique = true, nullable = false)
    private String phone;
    
    @Column(name = "name", nullable = false)
    private String name;
    
    @Column(name = "username")
    private String username;
    
    @Column(name = "email", unique = true)
    private String email;
    
    @Column(name = "age")
    private Integer age;
    
    @Column(name = "gender")
    private String gender;
    
    @Column(name = "height")
    private Double height;
    
    @Column(name = "weight")
    private Double weight;
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "enrolled", nullable = false, columnDefinition = "boolean default false")
    private boolean enrolled = false;
    
    // 🔥 DISEASES & SEVERITIES
    @Column(name = "diseases", length = 1000)
    private String diseases = "";
    
    @Column(name = "severities", length = 1000)
    private String severities = "";

    // 🔥 ALL GETTERS & SETTERS (UNCHANGED)...
    // ... (keep all existing getters/setters)

    // 🔥 ✅ FIXED: Controller uses THIS!
    public void setSeverities(String severityString) {
        this.severities = (severityString != null) ? severityString : "";
    }
    
    public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Integer getAge() {
		return age;
	}

	public void setAge(Integer age) {
		this.age = age;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public Double getHeight() {
		return height;
	}

	public void setHeight(Double height) {
		this.height = height;
	}

	public Double getWeight() {
		return weight;
	}

	public void setWeight(Double weight) {
		this.weight = weight;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public boolean isEnrolled() {
		return enrolled;
	}

	public void setEnrolled(boolean enrolled) {
		this.enrolled = enrolled;
	}

	public void setDiseases(String diseases) {
		this.diseases = diseases;
	}

	public String getSeverities() {
        return severities != null ? severities : "";
    }

    // 🔥 ✅ FIXED: Complete implementation
    public String getDiseaseSeverities() {
        return getSeverities();  // Return formatted string
    }

    // 🔥 EXISTING METHODS (keep these)...
    public List<String> getDiseases() {
        if (diseases == null || diseases.trim().isEmpty()) {
            return new ArrayList<>();
        }
        return List.of(diseases.split(","));
    }
    
    public void setDiseases(List<String> diseasesList) {
        if (diseasesList == null || diseasesList.isEmpty()) {
            this.diseases = "";
        } else {
            this.diseases = String.join(",", diseasesList);
        }
    }
    
    public Map<String, String> getSeverityMap() {
        Map<String, String> severityMap = new HashMap<>();
        if (severities != null && !severities.trim().isEmpty()) {
            String[] pairs = severities.split(",");
            for (String pair : pairs) {
                String[] keyValue = pair.split(":");
                if (keyValue.length == 2) {
                    severityMap.put(keyValue[0].trim(), keyValue[1].trim());
                }
            }
        }
        return severityMap;
    }
    
    public void updateSeverities(Map<String, String> severitiesMap) {
        if (severitiesMap == null || severitiesMap.isEmpty()) {
            this.severities = "";
        } else {
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<String, String> entry : severitiesMap.entrySet()) {
                if (sb.length() > 0) sb.append(",");
                sb.append(entry.getKey()).append(":").append(entry.getValue());
            }
            this.severities = sb.toString();
        }
    }

    @Override
    public String toString() {
        return "Patient{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", phone='" + phone + '\'' +
                ", diseases='" + diseases + '\'' +
                ", severities='" + severities + '\'' +
                ", enrolled=" + enrolled +
                '}';
    }
}
