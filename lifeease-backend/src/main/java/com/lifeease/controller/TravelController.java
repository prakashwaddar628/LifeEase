package com.lifeease.controller;

import com.lifeease.dto.FuelCostRequest;
import com.lifeease.dto.FuelCostResponse;
import com.lifeease.service.TravelService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/travel")
@RequiredArgsConstructor
public class TravelController {

    private final TravelService travelService;

    @PostMapping("/fuel-cost")
    public ResponseEntity<FuelCostResponse> calculateFuelCost(@RequestBody FuelCostRequest request) {
        return ResponseEntity.ok(travelService.calculateFuelCost(request));
    }
}
