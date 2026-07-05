package com.lifeease.service;

import com.lifeease.dto.FuelCostRequest;
import com.lifeease.dto.FuelCostResponse;
import org.springframework.stereotype.Service;

@Service
public class TravelService {

    public FuelCostResponse calculateFuelCost(FuelCostRequest request) {
        double fuelRequired = 0;
        if (request.getMileage() > 0) {
            fuelRequired = request.getDistance() / request.getMileage();
        }
        double estimatedCost = fuelRequired * request.getFuelPrice();

        FuelCostResponse response = new FuelCostResponse();
        response.setFuelRequired(fuelRequired);
        response.setEstimatedCost(estimatedCost);
        return response;
    }
}
