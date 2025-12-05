package com.pokemart.tcg.controller;

import com.pokemart.tcg.dto.CartItemDTO;
import com.pokemart.tcg.dto.UserDTO;
import com.pokemart.tcg.model.User;
import com.pokemart.tcg.service.AuthService;
import com.pokemart.tcg.service.InventoryService;
import com.pokemart.tcg.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"})
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private InventoryService inventoryService;

    @Autowired
    private AuthService authService;

    // Obtener todos los usuarios
    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<User> users = userRepository.findAll();
        List<UserDTO> userDTOs = users.stream()
                .map(user -> new UserDTO(user.getId(), user.getUsername(), user.getDinero()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(userDTOs);
    }

    // Obtener un usuario específico con todos sus datos
    @GetMapping("/users/{userId}")
    public ResponseEntity<Map<String, Object>> getUserDetails(@PathVariable Long userId) {
        User user = authService.getUserById(userId);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        List<CartItemDTO> inventory = inventoryService.getInventory(user);
        
        Map<String, Object> userDetails = new HashMap<>();
        userDetails.put("id", user.getId());
        userDetails.put("username", user.getUsername());
        userDetails.put("dinero", user.getDinero());
        userDetails.put("inventory", inventory);
        userDetails.put("totalCards", inventory.stream().mapToInt(CartItemDTO::getQuantity).sum());
        
        return ResponseEntity.ok(userDetails);
    }

    // Obtener estadísticas generales
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<User> users = userRepository.findAll();
        
        int totalUsers = users.size();
        int totalMoney = users.stream().mapToInt(User::getDinero).sum();
        int totalCards = 0;
        
        for (User user : users) {
            List<CartItemDTO> inventory = inventoryService.getInventory(user);
            totalCards += inventory.stream().mapToInt(CartItemDTO::getQuantity).sum();
        }
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", totalUsers);
        stats.put("totalMoneyInCirculation", totalMoney);
        stats.put("totalCardsSold", totalCards);
        stats.put("averageMoneyPerUser", totalUsers > 0 ? totalMoney / totalUsers : 0);
        
        return ResponseEntity.ok(stats);
    }

    // Obtener el inventario de todos los usuarios
    @GetMapping("/inventories")
    public ResponseEntity<Map<String, Object>> getAllInventories() {
        List<User> users = userRepository.findAll();
        
        Map<String, Object> allInventories = new HashMap<>();
        
        for (User user : users) {
            List<CartItemDTO> inventory = inventoryService.getInventory(user);
            Map<String, Object> userInfo = new HashMap<>();
            userInfo.put("username", user.getUsername());
            userInfo.put("dinero", user.getDinero());
            userInfo.put("inventory", inventory);
            userInfo.put("totalCards", inventory.stream().mapToInt(CartItemDTO::getQuantity).sum());
            
            allInventories.put("user_" + user.getId(), userInfo);
        }
        
        return ResponseEntity.ok(allInventories);
    }
}
