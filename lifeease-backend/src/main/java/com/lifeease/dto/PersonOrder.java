package com.lifeease.dto;

import lombok.Data;
import java.util.List;

@Data
public class PersonOrder {
    private String name;
    private List<BillItem> items;
}
