package com.pokemart.tcg.controller;

import com.pokemart.tcg.dto.AddToCartRequest;
import com.pokemart.tcg.dto.CartItemDTO;
import com.pokemart.tcg.dto.CheckoutResponse;
import com.pokemart.tcg.model.User;
import com.pokemart.tcg.service.AuthService;
import com.pokemart.tcg.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"})
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @Autowired
    private AuthService authService;

    @GetMapping("/{userId}")
    public ResponseEntity<List<CartItemDTO>> getInventory(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(inventoryService.getInventory(user));
    }

    @PostMapping("/{userId}/checkout")
    public ResponseEntity<CheckoutResponse> checkout(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        CheckoutResponse response = inventoryService.checkout(user);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{userId}/add")
    public ResponseEntity<CartItemDTO> addToInventory(@PathVariable Long userId, @RequestBody AddToCartRequest request) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        CartItemDTO inventoryItem = inventoryService.addToInventory(user, request);
        if (inventoryItem == null) {
            return ResponseEntity.badRequest().build();
        }
        
        return ResponseEntity.ok(inventoryItem);
    }

    @PutMapping("/{userId}/update/{inventoryItemId}")
    public ResponseEntity<Map<String, Boolean>> updateInventoryQuantity(
            @PathVariable Long userId,
            @PathVariable Long inventoryItemId,
            @RequestBody Map<String, Integer> request) {
        
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        Integer quantity = request.get("quantity");
        boolean success = inventoryService.updateInventoryQuantity(user, inventoryItemId, quantity);
        
        Map<String, Boolean> response = new java.util.HashMap<>();
        response.put("success", success);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{userId}/remove/{inventoryItemId}")
    public ResponseEntity<Map<String, Boolean>> removeFromInventory(
            @PathVariable Long userId,
            @PathVariable Long inventoryItemId) {
        
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        boolean success = inventoryService.removeFromInventory(user, inventoryItemId);
        
        Map<String, Boolean> response = new java.util.HashMap<>();
        response.put("success", success);
        return ResponseEntity.ok(response);
    }
}
