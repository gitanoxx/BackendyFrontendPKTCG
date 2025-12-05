package com.pokemart.tcg.repository;

import com.pokemart.tcg.model.InventoryItem;
import com.pokemart.tcg.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InventoryRepository extends JpaRepository<InventoryItem, Long> {
    List<InventoryItem> findByUser(User user);
    Optional<InventoryItem> findByUserAndProductId(User user, Long productId);
}
