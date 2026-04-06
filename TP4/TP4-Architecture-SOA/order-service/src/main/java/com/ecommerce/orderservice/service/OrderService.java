package com.ecommerce.orderservice.service;

import com.ecommerce.orderservice.exception.ProductNotFoundException;
import com.ecommerce.orderservice.exception.ProductServiceUnavailableException;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

@Service
public class OrderService {

    private final RestTemplate restTemplate = new RestTemplate();

    public String createOrder(Long productId) {

        try {
            String productUrl = "http://PRODUCT-SERVICE/products/" + productId;
            String product = restTemplate.getForObject(productUrl, String.class);

            return "Commande créée pour le produit : " + product;

        } catch (HttpClientErrorException.NotFound e) {
            // 🔴 Produit inexistant
            throw new ProductNotFoundException("Produit avec ID " + productId + " introuvable");

        } catch (ResourceAccessException e) {
            // 🔴 Product Service indisponible
            throw new ProductServiceUnavailableException("Le service Product est indisponible");

        }
    }
}