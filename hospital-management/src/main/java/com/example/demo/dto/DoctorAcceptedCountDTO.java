package com.example.demo.dto;

public class DoctorAcceptedCountDTO {

    private Integer doctorId;
    private String doctorName;
    private long acceptedCount;

    public DoctorAcceptedCountDTO(Integer doctorId, String doctorName, long acceptedCount) {
        this.doctorId = doctorId;
        this.doctorName = doctorName;
        this.acceptedCount = acceptedCount;
    }

    public Integer getDoctorId() {
        return doctorId;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public long getAcceptedCount() {
        return acceptedCount;
    }
}
