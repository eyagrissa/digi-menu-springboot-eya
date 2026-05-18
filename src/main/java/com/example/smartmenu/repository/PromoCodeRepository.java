package com.example.smartmenu.repository;

import com.example.smartmenu.entities.PromoCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface PromoCodeRepository extends JpaRepository<PromoCode, Long> {
    Optional<PromoCode> findByCodeAndActifTrue(String code);
    List<PromoCode> findByActifTrueAndDateDebutLessThanEqualAndDateFinGreaterThanEqual(LocalDate today, LocalDate today2);
}