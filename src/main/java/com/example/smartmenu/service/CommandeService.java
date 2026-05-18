package com.example.smartmenu.service;

import com.example.smartmenu.entities.Commande;
import com.example.smartmenu.repository.CommandeRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@AllArgsConstructor
public class CommandeService {

    private CommandeRepository commandeRepository;

    public List<Commande> findAll() {
        return commandeRepository.findAll();
    }

    public Commande findById(Long id) {
        return commandeRepository.findById(id).orElse(null);
    }

    public Commande save(Commande commande) {
        return commandeRepository.save(commande);
    }

    public void delete(Long id) {
        commandeRepository.deleteById(id);
    }
}
