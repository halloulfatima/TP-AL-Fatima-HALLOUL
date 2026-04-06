package com.ecommerce.orderservice.controller;

import com.ecommerce.orderservice.service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/{productId}")
    public String createOrder(@PathVariable Long productId) {
        return orderService.createOrder(productId);
    }
}