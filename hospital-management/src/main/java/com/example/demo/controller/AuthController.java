package com.example.demo.controller;

import org.springframework.web.bind.annotation.*;
import com.example.demo.repository.PatientRepository;
import com.example.demo.model.Patient;

@RestController
@CrossOrigin
@RequestMapping("/api/auth")
public class AuthController {

    private final PatientRepository repo;

    public AuthController(PatientRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/login")
    public Patient login(@RequestBody Patient req) {

        Patient p = repo.findByIdAndPassword(
                req.getId(),
                req.getPassword()
        );

        // ❌ Invalid ID / Password
        if (p == null) {
            throw new RuntimeException("INVALID_CREDENTIALS");
        }

        // ❌ Patient deleted / disabled by admin or receptionist
        if (!p.isActive()) {
            throw new RuntimeException("ACCOUNT_DISABLED");
        }

        // ✅ Login success
        p.setPassword(null); // 🔐 security
        return p;
    }
}
