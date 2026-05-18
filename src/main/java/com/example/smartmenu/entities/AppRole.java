package com.example.smartmenu.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class AppRole {

    @Id
    private String role;

    private String description;
}
