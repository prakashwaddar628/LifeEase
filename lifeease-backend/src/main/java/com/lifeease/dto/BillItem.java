package com.lifeease.dto;

import lombok.Data;
import java.util.List;

@Data
public class BillItem {
    private String name;
    private double price;
    private int quantity;
}
