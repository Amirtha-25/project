package com.example.demo.controller;

import com.example.demo.model.*;
import com.example.demo.repository.*;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import com.example.demo.dto.DoctorAcceptedCountDTO;
import jakarta.validation.Valid;
import com.example.demo.service.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@RestController
@CrossOrigin
@RequestMapping("/reception")
public class ReceptionistController {

    private final ReceptionistRepository rRepo;
    private final PatientRepository pRepo;
    private final AppointmentRepository aRepo;
    private final DoctorRepository dRepo;
    private final BillRepository bRepo;
    private final EmailService emailService;


    public ReceptionistController(
            ReceptionistRepository rRepo,
            PatientRepository pRepo,
            AppointmentRepository aRepo,
            DoctorRepository dRepo,
            BillRepository bRepo,
            EmailService emailService) {
        this.rRepo = rRepo;
        this.pRepo = pRepo;
        this.aRepo = aRepo;
        this.dRepo = dRepo;
        this.bRepo = bRepo;
        this.emailService = emailService;
    }

    // 🔐 RECEPTIONIST LOGIN
    @PostMapping("/login")
    public Receptionist login(@RequestBody Receptionist r) {

        Receptionist receptionist =
                rRepo.findByReceptionistIdAndPassword(
                        r.getReceptionistId(),
                        r.getPassword()
                );

        if (receptionist == null || !receptionist.isActive()) {
            throw new RuntimeException("Invalid ID or Password");
        }

        return receptionist;
    }



    // 🧑‍⚕️ REGISTER PATIENT (ONLY ACTIVE RECEPTIONIST)
    @PostMapping("/patient")
    public Map<String, String> register(
            @RequestParam Long receptionistId,
            @Valid @RequestBody Patient p) {

        Receptionist r = rRepo.findById(receptionistId)
                .orElseThrow(() -> new RuntimeException("Receptionist not found"));

        if (!r.isActive()) {
            throw new RuntimeException("Unauthorized receptionist");
        }

        if (pRepo.findByPhone(p.getPhone()) != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Patient already registered"
            );
        }

        if (pRepo.findByEmail(p.getEmail()) != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Email already registered"
            );
        }

        String generatedPassword = "P" + (int)(Math.random() * 10000);
        p.setPassword(generatedPassword);
        p.setActive(true);

        Patient savedPatient = pRepo.save(p);

        // ✅ Send email after saving
        emailService.sendPatientCredentials(
                savedPatient.getEmail(),
                savedPatient.getId(),
                savedPatient.getPassword()
        );

        Map<String, String> response = new HashMap<>();
        response.put("id", String.valueOf(savedPatient.getId()));
        response.put("password", savedPatient.getPassword());

        return response;
    }

    // 📋 GET ALL PATIENTS (only active)
    @GetMapping("/patients")
    public List<Patient> getAllPatients() {
        return pRepo.findAll()
                .stream()
                .filter(Patient::isActive)
                .toList();
    }

    // 📋 VIEW DOCTORS (only active)
    @GetMapping("/doctors")
    public List<Doctor> doctors() {
        return dRepo.findAll()
                .stream()
                .filter(Doctor::isActive)
                .toList();
    }

    // ✅ ACCEPT / REJECT APPOINTMENT
    @PutMapping("/appointment/{appointmentId}/process")
    public Appointment processAppointment(
            @PathVariable Long appointmentId,
            @RequestParam boolean accept) {

        Appointment a = aRepo.findByAppointmentId(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        if (accept) {
            long count = aRepo.countByDoctorIdAndStatus(
                    a.getDoctorId(), "ACCEPTED");

            a.setStatus(count >= 5 ? "REJECTED" : "ACCEPTED");
        } else {
            a.setStatus("REJECTED");
        }

        return aRepo.save(a);
    }

    // 💵 BILL
    @PostMapping("/bill")
    public Bill bill(@RequestBody Bill b) {
        b.setStatus("UNPAID");
        return bRepo.save(b);
    }

    @PutMapping("/bill/pay/{billId}")
    public Bill pay(@PathVariable Long billId) {
        Bill b = bRepo.findById(billId).orElseThrow();
        b.setStatus("PAID");
        return bRepo.save(b);
    }

    // 📥 VIEW REQUESTED APPOINTMENTS (RECEPTIONIST)
    // 📥 VIEW ALL REQUESTED APPOINTMENTS (FOR ANY RECEPTIONIST)
    @GetMapping("/appointments/requested")
    public List<Appointment> getRequestedAppointments() {
        return aRepo.findByStatus("REQUESTED");
    }
    @GetMapping("/doctors/accepted-count")
    public List<DoctorAcceptedCountDTO> getDoctorAcceptedCount() {

        List<Doctor> doctors = dRepo.findAll();

        return doctors.stream()
                .filter(Doctor::isActive)
                .map(d -> {
                    long count = aRepo.countByDoctorIdAndStatus(
                            d.getDoctorId(),
                            "ACCEPTED"
                    );

                    return new DoctorAcceptedCountDTO(
                            d.getDoctorId(),
                            d.getDoctorName(),
                            count
                    );
                })
                .toList();
    }

}
