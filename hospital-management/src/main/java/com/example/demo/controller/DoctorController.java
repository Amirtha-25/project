package com.example.demo.controller;

import com.example.demo.model.Doctor;
import com.example.demo.repository.DoctorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/doctor")
public class DoctorController {

    private final DoctorRepository repo;

    public DoctorController(DoctorRepository repo) {
        this.repo = repo;
    }

    // 🔐 DOCTOR LOGIN
    @PostMapping("/login")
    public String login(@RequestBody Doctor d) {

        Doctor doc = repo.findById(d.getDoctorId()).orElse(null);

        // ❌ Doctor not found
        if (doc == null) {
            return "INVALID_ID";
        }

        // ❌ Doctor deleted / disabled by admin
        if (!doc.isActive()) {
            return "ACCOUNT_DISABLED";
        }

        // ❌ Wrong password
        if (!doc.getPassword().equals(d.getPassword())) {
            return "INVALID_PASSWORD";
        }

        // ✅ Success
        return "SUCCESS";
    }

    // ✅ GET ALL DOCTORS (For Booking)
    @GetMapping("/all")
    public List<Doctor> getAllDoctors() {
        return repo.findAll();
    }
}
