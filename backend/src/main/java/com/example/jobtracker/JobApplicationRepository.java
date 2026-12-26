package com.example.jobtracker;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

// Spring writes the SQL: save, findById, delete and more come free
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByStatus(Status status);
}
