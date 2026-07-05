package com.lifeease.dto;

import lombok.Data;

@Data
public class FuelCostRequest {
    private double distance; // in km
    private double mileage;  // km per liter
    private double fuelPrice; // per liter
}
