package com.pokemart.tcg.service;

import com.pokemart.tcg.dto.AddToCartRequest;
import com.pokemart.tcg.dto.CartItemDTO;
import com.pokemart.tcg.dto.ProductDTO;
import com.pokemart.tcg.model.CartItem;
import com.pokemart.tcg.model.Product;
import com.pokemart.tcg.model.User;
import com.pokemart.tcg.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductService productService;

    @Autowired
    private InventoryService inventoryService;

    public List<CartItemDTO> getCartItems(User user) {
        return cartRepository.findByUser(user).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CartItemDTO addToCart(User user, AddToCartRequest request) {
        Product product = productService.getProductById(request.getProductId());
        if (product == null) {
            return null;
        }

        CartItem cartItem = cartRepository.findByUserAndProductId(user, request.getProductId())
                .orElse(null);

        if (cartItem != null) {
            // Si ya existe, aumentar cantidad
            cartItem.setQuantity(cartItem.getQuantity() + (request.getQuantity() != null ? request.getQuantity() : 1));
        } else {
            // Si no existe, crear nuevo
            cartItem = new CartItem();
            cartItem.setUser(user);
            cartItem.setProduct(product);
            cartItem.setQuantity(request.getQuantity() != null ? request.getQuantity() : 1);
        }

        cartItem = cartRepository.save(cartItem);
        return convertToDTO(cartItem);
    }

    public boolean updateQuantity(User user, Long cartItemId, Integer quantity) {
        CartItem cartItem = cartRepository.findById(cartItemId).orElse(null);
        
        if (cartItem == null || !cartItem.getUser().getId().equals(user.getId())) {
            return false;
        }

        if (quantity <= 0) {
            cartRepository.delete(cartItem);
        } else {
            cartItem.setQuantity(quantity);
            cartRepository.save(cartItem);
        }
        return true;
    }

    public boolean removeFromCart(User user, Long cartItemId) {
        CartItem cartItem = cartRepository.findById(cartItemId).orElse(null);
        
        if (cartItem == null || !cartItem.getUser().getId().equals(user.getId())) {
            return false;
        }

        cartRepository.delete(cartItem);
        return true;
    }

    @Transactional
    public void clearCart(User user) {
        cartRepository.deleteByUser(user);
    }

    public Integer getCartTotal(User user) {
        return cartRepository.findByUser(user).stream()
                .mapToInt(CartItem::getQuantity)
                .sum();
    }

    public Integer getCartPrice(User user) {
        return cartRepository.findByUser(user).stream()
                .mapToInt(item -> item.getProduct().getPrice() * item.getQuantity())
                .sum();
    }

    public java.util.Map<String, Object> checkout(User user) {
        com.pokemart.tcg.dto.CheckoutResponse response = inventoryService.checkout(user);
        
        java.util.Map<String, Object> result = new java.util.HashMap<>();
        result.put("success", response.isSuccess());
        result.put("message", response.getMessage());
        result.put("newBalance", response.getNewBalance());
        
        return result;
    }

    private CartItemDTO convertToDTO(CartItem cartItem) {
        Product product = cartItem.getProduct();
        ProductDTO productDTO = new ProductDTO(
                product.getId(),
                product.getName(),
                "₽" + product.getPrice(),
                product.getCardId(),
                product.getSetName()
        );
        
        return new CartItemDTO(
                cartItem.getId(),
                productDTO,
                cartItem.getQuantity()
        );
    }
}
