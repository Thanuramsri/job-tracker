package com.example.jobtracker;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

// Routes, like an Express router
@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {
    private final JobApplicationRepository repo;

    public JobApplicationController(JobApplicationRepository repo) { this.repo = repo; }

    @GetMapping
    public List<JobApplication> list(@RequestParam(required = false) Status status) {
        return status == null ? repo.findAll() : repo.findByStatus(status);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplication create(@Valid @RequestBody JobApplication app) {
        app.setId(null);
        return repo.save(app);
    }

    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id, @Valid @RequestBody JobApplication app) {
        check(id);
        app.setId(id);
        return repo.save(app);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        check(id);
        repo.deleteById(id);
    }

    private void check(Long id) {
        if (!repo.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    }
}
