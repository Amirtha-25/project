package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.model.Receptionist;

public interface ReceptionistRepository extends JpaRepository<Receptionist, Long> {
    Receptionist findByReceptionistIdAndPassword(Long receptionistId, String password);

    Receptionist findByPhone(String phone);

}
