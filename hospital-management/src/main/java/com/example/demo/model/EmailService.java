package com.example.demo.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendPatientCredentials(String toEmail, Long id, String password) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Your Patient Login Credentials");
        message.setText(
                "Hello,\n\n" +
                        "Your patient account has been created.\n\n" +
                        "Patient ID: " + id + "\n" +
                        "Password: " + password + "\n\n" +
                        "Please keep it safe.\n\n" +
                        "Thank you."
        );

        mailSender.send(message);
    }
}
