package com.example.demo.repository;

import com.example.demo.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Patient dashboard – My Appointments
    List<Appointment> findByPatientId(Long patientId);

    // Doctor dashboard – Today's Appointments
    List<Appointment> findByDoctorId(Integer doctorId);

    // Find by appointment id
    Optional<Appointment> findByAppointmentId(Long appointmentId);
    long countByDoctorIdAndStatus(Integer doctorId, String status);

    // ✅ ADD THIS LINE HERE 👇 (INSIDE interface)
    List<Appointment> findByStatus(String status);
    List<Appointment> findByDoctorIdAndStatusIn(
            Integer doctorId,
            List<String> status
    );



}
