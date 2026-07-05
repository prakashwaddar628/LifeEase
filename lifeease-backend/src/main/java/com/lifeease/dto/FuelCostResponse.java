package com.lifeease.dto;

import lombok.Data;

@Data
public class FuelCostResponse {
    private double fuelRequired;
    private double estimatedCost;
}
