package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "receptionists")
@Getter @Setter
public class Receptionist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long receptionistId;  // auto-generated ID

    private String name;
    private int age;
    private String gender;
    private String phone;          // unique

    private String password;       // auto-generated password
    private boolean active = true;
     // instead of 'name'

}
