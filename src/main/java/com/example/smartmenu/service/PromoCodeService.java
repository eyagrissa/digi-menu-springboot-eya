package com.example.smartmenu.service;

import com.example.smartmenu.entities.PromoCode;
import com.example.smartmenu.repository.PromoCodeRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@AllArgsConstructor
public class PromoCodeService {

    private PromoCodeRepository promoCodeRepository;

    public Optional<PromoCode> validatePromo(String code) {
        LocalDate today = LocalDate.now();
        Optional<PromoCode> promo = promoCodeRepository.findByCodeAndActifTrue(code);
        if (promo.isPresent()) {
            PromoCode p = promo.get();
            if (p.getDateDebut().isBefore(today) && p.getDateFin().isAfter(today)) {
                return promo;
            }
        }
        return Optional.empty();
    }

    public List<PromoCode> getActivePromos() {
        LocalDate today = LocalDate.now();
        return promoCodeRepository.findByActifTrueAndDateDebutLessThanEqualAndDateFinGreaterThanEqual(today, today);
    }

    public PromoCode createPromo(PromoCode promo) {
        return promoCodeRepository.save(promo);
    }

    public void deletePromo(Long id) {
        promoCodeRepository.deleteById(id);
    }
}