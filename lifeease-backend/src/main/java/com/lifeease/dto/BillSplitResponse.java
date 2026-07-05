package com.lifeease.dto;

import lombok.Data;
import java.util.List;

@Data
public class BillSplitResponse {
    private double subtotal;
    private double totalGst;
    private double totalServiceCharge;
    private double deliveryCharge;
    private double totalDiscount;
    private double grandTotal;
    private List<PersonShare> shares;
}
