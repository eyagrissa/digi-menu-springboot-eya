package com.example.smartmenu.service;

import com.example.smartmenu.entities.Plat;
import com.example.smartmenu.repository.PlatRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@AllArgsConstructor
public class PlatService {

    private PlatRepository platRepository;

    public List<Plat> findAll() {
        return platRepository.findAll();
    }

    public Plat findById(Long id) {
        return platRepository.findById(id).orElse(null);
    }

    public Plat save(Plat plat) {
        return platRepository.save(plat);
    }

    public void delete(Long id) {
        platRepository.deleteById(id);
    }

    public List<Plat> findByCategorie(Long idCategorie) {
        return platRepository.findByCategorie_IdCategorie(idCategorie);
    }
}
