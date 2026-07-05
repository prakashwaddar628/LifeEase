package com.lifeease.dto;

import lombok.Data;

@Data
public class PersonShare {
    private String name;
    private double itemsTotal;
    private double shareOfGst;
    private double shareOfServiceCharge;
    private double shareOfDelivery;
    private double shareOfDiscount;
    private double finalAmount;
}
