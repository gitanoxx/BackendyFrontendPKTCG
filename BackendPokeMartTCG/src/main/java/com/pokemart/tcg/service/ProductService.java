package com.pokemart.tcg.service;

import com.pokemart.tcg.dto.ProductDTO;
import com.pokemart.tcg.model.Product;
import com.pokemart.tcg.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @PostConstruct
    public void initProducts() {
        // Solo inicializar si la base de datos está vacía
        if (productRepository.count() == 0) {
            productRepository.save(new Product(null, "Charizard", 350, "base1/4", "Base Set"));
            productRepository.save(new Product(null, "Blastoise", 280, "base1/2", "Base Set"));
            productRepository.save(new Product(null, "Venusaur", 260, "base1/15", "Base Set"));
            productRepository.save(new Product(null, "Pikachu", 150, "base1/58", "Base Set"));
            productRepository.save(new Product(null, "Alakazam", 200, "base1/1", "Base Set"));
            productRepository.save(new Product(null, "Machamp", 180, "base1/8", "Base Set"));
            productRepository.save(new Product(null, "Gyarados", 220, "base1/6", "Base Set"));
            productRepository.save(new Product(null, "Vaporeon", 180, "base2-28", "Base Set 2"));
            productRepository.save(new Product(null, "Mewtwo", 450, "base1/10", "Base Set"));
            productRepository.save(new Product(null, "Eevee", 120, "base2/51", "Jungle"));
            productRepository.save(new Product(null, "Raichu", 220, "base1/14", "Base Set"));
            productRepository.save(new Product(null, "Nidoking", 190, "base1/11", "Base Set"));
            productRepository.save(new Product(null, "Eevee", 130, "base5-55", "Base Set 2"));
            productRepository.save(new Product(null, "Eevee", 140, "gym2-51", "Gym Challenge"));
        }
    }

    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }

    public ProductDTO getProductDTOById(Long id) {
        Product product = getProductById(id);
        return product != null ? convertToDTO(product) : null;
    }

    public ProductDTO addProduct(ProductDTO productDTO) {
        Product product = new Product();
        product.setName(productDTO.getName());
        // Extraer el número del precio (remover ₽)
        String priceStr = productDTO.getPrice().replace("₽", "").trim();
        product.setPrice(Integer.parseInt(priceStr));
        product.setCardId(productDTO.getCardId());
        product.setSetName(productDTO.getSet());
        
        Product savedProduct = productRepository.save(product);
        return convertToDTO(savedProduct);
    }

    public ProductDTO updateProduct(Long id, ProductDTO productDTO) {
        Product product = getProductById(id);
        if (product == null) {
            return null;
        }
        
        product.setName(productDTO.getName());
        // Extraer el número del precio (remover ₽ si existe)
        String priceStr = productDTO.getPrice().replace("₽", "").trim();
        product.setPrice(Integer.parseInt(priceStr));
        product.setCardId(productDTO.getCardId());
        product.setSetName(productDTO.getSet());
        
        Product updatedProduct = productRepository.save(product);
        return convertToDTO(updatedProduct);
    }

    public boolean deleteProduct(Long id) {
        Product product = getProductById(id);
        if (product == null) {
            return false;
        }
        
        productRepository.delete(product);
        return true;
    }

    private ProductDTO convertToDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setPrice("₽" + product.getPrice());
        dto.setCardId(product.getCardId());
        dto.setSet(product.getSetName());
        return dto;
    }
}
