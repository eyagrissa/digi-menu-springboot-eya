package com.example.smartmenu.entities;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Commande {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCommande;

    private LocalDate dateCommande;
    private String statut;
    private Double montantTotal;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "commande_plat",
        joinColumns = @JoinColumn(name = "commande_id"),
        inverseJoinColumns = @JoinColumn(name = "plat_id")
    )
    private List<Plat> plats;
}
