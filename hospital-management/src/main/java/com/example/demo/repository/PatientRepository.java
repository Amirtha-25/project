package com.example.demo.repository;

import com.example.demo.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepository extends JpaRepository<Patient, Long> {

    Patient findByPhone(String phone);

    Patient findByIdAndPassword(Long id, String password);
    //Patient findByIdAndPasswordAndActive(Long id, String password, boolean active);
    Patient findByEmail(String email);

}

