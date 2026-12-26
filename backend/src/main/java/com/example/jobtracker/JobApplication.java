package com.example.jobtracker;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

// One object = one row in the table (like a Mongoose model)
@Entity
public class JobApplication {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank private String company;
    @NotBlank private String role;
    @NotNull @Enumerated(EnumType.STRING) private Status status;
    private LocalDate appliedOn;

    // Getters and setters let Spring read and fill the private fields
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public LocalDate getAppliedOn() { return appliedOn; }
    public void setAppliedOn(LocalDate appliedOn) { this.appliedOn = appliedOn; }
}
