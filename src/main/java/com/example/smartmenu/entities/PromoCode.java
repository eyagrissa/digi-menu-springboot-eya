package com.example.smartmenu.entities;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class PromoCode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String code;
    private String description;
    private Double discount; // en pourcentage (ex: 10 pour 10%)
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private Boolean actif;
}