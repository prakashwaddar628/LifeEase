package com.lifeease.dto;

import lombok.Data;
import java.util.List;

@Data
public class BillSplitRequest {
    private List<PersonOrder> persons;
    private double gstPercentage;
    private double serviceChargePercentage;
    private double deliveryCharge;
    private double discountPercentage;
}
