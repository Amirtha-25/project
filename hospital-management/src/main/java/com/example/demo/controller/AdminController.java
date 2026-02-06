package com.example.demo.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.example.demo.model.Doctor;
import com.example.demo.model.Receptionist;
import com.example.demo.model.Patient;

import com.example.demo.repository.DoctorRepository;
import com.example.demo.repository.ReceptionistRepository;
import com.example.demo.repository.PatientRepository;

import com.example.demo.model.Admin;
import com.example.demo.repository.AdminRepository;

import java.util.Random;
import java.util.UUID;
import java.util.List;


@RestController
@RequestMapping("/admin")
@CrossOrigin
public class AdminController {

    @Autowired
    DoctorRepository doctorRepo;

    @Autowired
    ReceptionistRepository receptionistRepo;

    @Autowired
    PatientRepository patientRepo;

    @Autowired
    AdminRepository adminRepo;
    // CREATE DOCTOR
    @PostMapping("/login")
    public Admin login(@RequestBody Admin a) {
        Admin admin = adminRepo.findByUsernameAndPassword(
                a.getUsername(),
                a.getPassword()
        );

        if (admin == null) {
            throw new RuntimeException("Invalid credentials");
        }

        return admin;
    }
    @PostMapping("/doctor")
    public Doctor createDoctor(@RequestBody Doctor d) {
        d.setDoctorId((int)(Math.random() * 9000 + 1000));
        d.setPassword(UUID.randomUUID().toString().substring(0, 8));
        d.setActive(true);
        return doctorRepo.save(d);
    }

    // CREATE RECEPTIONIST
    @PostMapping("/receptionist")
    public Receptionist createReceptionist(@RequestBody Receptionist r) {

        if (receptionistRepo.findByPhone(r.getPhone()) != null) {
            throw new RuntimeException("Phone number already exists");
        }

        // AUTO PASSWORD
        r.setPassword(UUID.randomUUID().toString().substring(0, 8));

        // ACTIVE
        r.setActive(true);

        return receptionistRepo.save(r);
    }






    // DELETE DOCTOR
    @DeleteMapping("/doctor/{id}")
    public void disableDoctor(@PathVariable Integer id) {
        Doctor d = doctorRepo.findById(id).orElseThrow();
        d.setActive(false);
        doctorRepo.save(d);
    }

    // DELETE RECEPTIONIST
    @DeleteMapping("/receptionist/{id}")
    public void disableReceptionist(@PathVariable Long id) {
        Receptionist r = receptionistRepo.findById(id).orElseThrow();
        r.setActive(false);
        receptionistRepo.save(r);
    }

    // DELETE PATIENT
    @DeleteMapping("/patient/{id}")
    public void disablePatient(@PathVariable Long id) {
        Patient p = patientRepo.findById(id).orElseThrow();
        p.setActive(false);
        patientRepo.save(p);
    }
    @PostMapping("/doctor/login")
    public Doctor doctorLogin(@RequestBody Doctor d) {
        Doctor doctor = doctorRepo.findByDoctorIdAndPassword(d.getDoctorId(), d.getPassword());
        if (doctor == null || !doctor.isActive()) {
            throw new RuntimeException("Invalid credentials or inactive doctor");
        }
        return doctor;
    }
    @PostMapping("/receptionist/login")
    public Receptionist receptionistLogin(@RequestBody Receptionist r) {

        Receptionist receptionist =
                receptionistRepo.findByReceptionistIdAndPassword(
                        r.getReceptionistId(),
                        r.getPassword()
                );

        if (receptionist == null || !receptionist.isActive()) {
            throw new RuntimeException("Invalid credentials or inactive receptionist");
        }

        return receptionist;
    }
    @GetMapping("/receptionists")
    public List<Receptionist> getAllReceptionists() {
        return receptionistRepo.findAll()
                .stream()
                .filter(Receptionist::isActive)
                .toList();
    }


    @GetMapping("/patients")
    public List<Patient> getAllPatients() {
        return patientRepo.findAll()
                .stream()
                .filter(Patient::isActive)
                .toList();
    }

}
