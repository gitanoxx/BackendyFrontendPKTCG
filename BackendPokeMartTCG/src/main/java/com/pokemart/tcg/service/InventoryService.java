package com.pokemart.tcg.service;

import com.pokemart.tcg.dto.CartItemDTO;
import com.pokemart.tcg.dto.CheckoutResponse;
import com.pokemart.tcg.model.CartItem;
import com.pokemart.tcg.model.InventoryItem;
import com.pokemart.tcg.model.User;
import com.pokemart.tcg.repository.InventoryRepository;
import com.pokemart.tcg.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private com.pokemart.tcg.repository.CartRepository cartRepository;

    @Autowired
    private com.pokemart.tcg.repository.ProductRepository productRepository;

    public List<CartItemDTO> getInventory(User user) {
        return inventoryRepository.findByUser(user).stream()
                .map(this::convertToDTO)
                .toList();
    }

    @Transactional
    public CheckoutResponse checkout(User user) {
        // Obtener items del carrito desde la base de datos
        List<CartItem> cartItems = cartRepository.findByUser(user);
        
        if (cartItems.isEmpty()) {
            return new CheckoutResponse(false, "El carrito está vacío", user.getDinero());
        }

        // Calcular precio total
        Integer totalPrice = cartItems.stream()
                .mapToInt(item -> item.getProduct().getPrice() * item.getQuantity())
                .sum();

        // Validar dinero suficiente
        if (user.getDinero() < totalPrice) {
            return new CheckoutResponse(false, "No tienes suficiente dinero para esta compra", user.getDinero());
        }

        // Restar dinero
        user.setDinero(user.getDinero() - totalPrice);
        userRepository.save(user);

        // Agregar items al inventario
        cartItems.forEach(cartItem -> {
            Long productId = cartItem.getProduct().getId();
            Integer quantity = cartItem.getQuantity();

            InventoryItem inventoryItem = inventoryRepository
                    .findByUserAndProductId(user, productId)
                    .orElse(null);

            if (inventoryItem != null) {
                inventoryItem.setQuantity(inventoryItem.getQuantity() + quantity);
            } else {
                inventoryItem = new InventoryItem();
                inventoryItem.setUser(user);
                inventoryItem.setProduct(cartItem.getProduct());
                inventoryItem.setQuantity(quantity);
            }

            inventoryRepository.save(inventoryItem);
        });

        // Vaciar carrito
        cartRepository.deleteByUser(user);

        return new CheckoutResponse(true, "¡Compra exitosa! Las cartas se agregaron a tu inventario", user.getDinero());
    }

    @Transactional
    public CartItemDTO addToInventory(User user, com.pokemart.tcg.dto.AddToCartRequest request) {
        com.pokemart.tcg.model.Product product = productRepository.findById(request.getProductId()).orElse(null);
        
        if (product == null) {
            return null;
        }

        InventoryItem inventoryItem = inventoryRepository
                .findByUserAndProductId(user, request.getProductId())
                .orElse(null);

        if (inventoryItem != null) {
            inventoryItem.setQuantity(inventoryItem.getQuantity() + request.getQuantity());
        } else {
            inventoryItem = new InventoryItem();
            inventoryItem.setUser(user);
            inventoryItem.setProduct(product);
            inventoryItem.setQuantity(request.getQuantity());
        }

        inventoryRepository.save(inventoryItem);
        return convertToDTO(inventoryItem);
    }

    @Transactional
    public boolean updateInventoryQuantity(User user, Long inventoryItemId, Integer quantity) {
        InventoryItem inventoryItem = inventoryRepository.findById(inventoryItemId).orElse(null);
        
        if (inventoryItem == null || !inventoryItem.getUser().getId().equals(user.getId())) {
            return false;
        }

        if (quantity <= 0) {
            inventoryRepository.delete(inventoryItem);
        } else {
            inventoryItem.setQuantity(quantity);
            inventoryRepository.save(inventoryItem);
        }

        return true;
    }

    @Transactional
    public boolean removeFromInventory(User user, Long inventoryItemId) {
        InventoryItem inventoryItem = inventoryRepository.findById(inventoryItemId).orElse(null);
        
        if (inventoryItem == null || !inventoryItem.getUser().getId().equals(user.getId())) {
            return false;
        }

        inventoryRepository.delete(inventoryItem);
        return true;
    }

    private CartItemDTO convertToDTO(InventoryItem inventoryItem) {
        com.pokemart.tcg.model.Product product = inventoryItem.getProduct();
        com.pokemart.tcg.dto.ProductDTO productDTO = new com.pokemart.tcg.dto.ProductDTO(
                product.getId(),
                product.getName(),
                "₽" + product.getPrice(),
                product.getCardId(),
                product.getSetName()
        );
        
        return new CartItemDTO(
                inventoryItem.getId(),
                productDTO,
                inventoryItem.getQuantity()
        );
    }
}
