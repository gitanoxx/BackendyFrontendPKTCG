package com.pokemart.tcg.controller;

import com.pokemart.tcg.dto.AddToCartRequest;
import com.pokemart.tcg.dto.CartItemDTO;
import com.pokemart.tcg.model.User;
import com.pokemart.tcg.service.AuthService;
import com.pokemart.tcg.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"})
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private AuthService authService;

    @GetMapping("/{userId}")
    public ResponseEntity<List<CartItemDTO>> getCart(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(cartService.getCartItems(user));
    }

    @PostMapping("/{userId}/add")
    public ResponseEntity<CartItemDTO> addToCart(@PathVariable Long userId, @RequestBody AddToCartRequest request) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        CartItemDTO cartItem = cartService.addToCart(user, request);
        if (cartItem == null) {
            return ResponseEntity.badRequest().build();
        }
        
        return ResponseEntity.ok(cartItem);
    }

    @PutMapping("/{userId}/update/{cartItemId}")
    public ResponseEntity<Map<String, Boolean>> updateQuantity(
            @PathVariable Long userId,
            @PathVariable Long cartItemId,
            @RequestBody Map<String, Integer> request) {
        
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        Integer quantity = request.get("quantity");
        boolean success = cartService.updateQuantity(user, cartItemId, quantity);
        
        Map<String, Boolean> response = new HashMap<>();
        response.put("success", success);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{userId}/remove/{cartItemId}")
    public ResponseEntity<Map<String, Boolean>> removeFromCart(
            @PathVariable Long userId,
            @PathVariable Long cartItemId) {
        
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        boolean success = cartService.removeFromCart(user, cartItemId);
        
        Map<String, Boolean> response = new HashMap<>();
        response.put("success", success);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{userId}/total")
    public ResponseEntity<Map<String, Integer>> getCartTotal(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        Map<String, Integer> response = new HashMap<>();
        response.put("total", cartService.getCartTotal(user));
        response.put("price", cartService.getCartPrice(user));
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{userId}/clear")
    public ResponseEntity<Map<String, Boolean>> clearCart(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        cartService.clearCart(user);
        
        Map<String, Boolean> response = new HashMap<>();
        response.put("success", true);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{userId}/checkout")
    public ResponseEntity<Map<String, Object>> checkout(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        Map<String, Object> result = cartService.checkout(user);
        
        if (!(Boolean) result.get("success")) {
            return ResponseEntity.badRequest().body(result);
        }
        
        return ResponseEntity.ok(result);
    }
}
