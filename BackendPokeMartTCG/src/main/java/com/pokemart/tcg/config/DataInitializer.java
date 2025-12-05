package com.pokemart.tcg.config;

import com.pokemart.tcg.model.Product;
import com.pokemart.tcg.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(ProductRepository productRepository) {
        return args -> {
            // Solo insertar si no hay productos
            if (productRepository.count() == 0) {
                System.out.println("Insertando productos iniciales...");
                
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
                
                System.out.println("✅ Productos insertados correctamente: " + productRepository.count());
            } else {
                System.out.println("✅ Productos ya existen en la base de datos: " + productRepository.count());
            }
        };
    }
}
