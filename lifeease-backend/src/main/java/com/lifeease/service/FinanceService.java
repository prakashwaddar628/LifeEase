package com.lifeease.service;

import com.lifeease.dto.*;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
public class FinanceService {

    public BillSplitResponse splitBill(BillSplitRequest request) {
        double subtotal = 0;
        
        // Calculate items total for each person and subtotal
        for (PersonOrder person : request.getPersons()) {
            double personTotal = 0;
            if (person.getItems() != null) {
                for (BillItem item : person.getItems()) {
                    personTotal += (item.getPrice() * item.getQuantity());
                }
            }
            subtotal += personTotal;
        }

        double totalGst = subtotal * (request.getGstPercentage() / 100.0);
        double totalServiceCharge = subtotal * (request.getServiceChargePercentage() / 100.0);
        double totalDiscount = subtotal * (request.getDiscountPercentage() / 100.0);
        double deliveryCharge = request.getDeliveryCharge();
        
        double grandTotal = subtotal + totalGst + totalServiceCharge + deliveryCharge - totalDiscount;

        List<PersonShare> shares = new ArrayList<>();
        
        for (PersonOrder person : request.getPersons()) {
            double itemsTotal = 0;
            if (person.getItems() != null) {
                for (BillItem item : person.getItems()) {
                    itemsTotal += (item.getPrice() * item.getQuantity());
                }
            }
            
            double ratio = subtotal > 0 ? itemsTotal / subtotal : 0;
            
            PersonShare share = new PersonShare();
            share.setName(person.getName());
            share.setItemsTotal(itemsTotal);
            share.setShareOfGst(totalGst * ratio);
            share.setShareOfServiceCharge(totalServiceCharge * ratio);
            share.setShareOfDelivery(deliveryCharge * ratio);
            share.setShareOfDiscount(totalDiscount * ratio);
            share.setFinalAmount(itemsTotal + share.getShareOfGst() + share.getShareOfServiceCharge() 
                                 + share.getShareOfDelivery() - share.getShareOfDiscount());
            
            shares.add(share);
        }

        BillSplitResponse response = new BillSplitResponse();
        response.setSubtotal(subtotal);
        response.setTotalGst(totalGst);
        response.setTotalServiceCharge(totalServiceCharge);
        response.setDeliveryCharge(deliveryCharge);
        response.setTotalDiscount(totalDiscount);
        response.setGrandTotal(grandTotal);
        response.setShares(shares);

        return response;
    }
}
