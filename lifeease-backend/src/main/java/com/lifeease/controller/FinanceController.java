package com.lifeease.controller;

import com.lifeease.dto.BillSplitRequest;
import com.lifeease.dto.BillSplitResponse;
import com.lifeease.service.FinanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/finance")
@RequiredArgsConstructor
public class FinanceController {

    private final FinanceService financeService;

    @PostMapping("/split-bill")
    public ResponseEntity<BillSplitResponse> splitBill(@RequestBody BillSplitRequest request) {
        return ResponseEntity.ok(financeService.splitBill(request));
    }
}
