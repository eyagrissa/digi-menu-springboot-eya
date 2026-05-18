package com.example.smartmenu.repository;

import com.example.smartmenu.entities.Plat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PlatRepository extends JpaRepository<Plat, Long> {
    List<Plat> findByCategorie_IdCategorie(Long idCategorie);
}
