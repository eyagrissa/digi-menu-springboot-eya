package com.example.smartmenu;

import com.example.smartmenu.entities.Categorie;
import com.example.smartmenu.entities.Plat;
import com.example.smartmenu.service.AccountService;
import com.example.smartmenu.service.CategorieService;
import com.example.smartmenu.service.PlatService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class SmartmenuApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartmenuApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(AccountService accountService,
                               CategorieService categorieService,
                               PlatService platService) {
        return args -> {
            // Créer les rôles
            createRoleIfNotExists(accountService, "ADMIN");
            createRoleIfNotExists(accountService, "USER");

            // Créer les utilisateurs
            createUserIfNotExists(accountService, "admin", "1234", "admin@gmail.com");
            createUserIfNotExists(accountService, "user1", "1234", "user1@gmail.com");

            // Assigner les rôles
            try { accountService.addRoleToUser("admin", "ADMIN"); } catch (Exception e) {}
            try { accountService.addRoleToUser("admin", "USER"); } catch (Exception e) {}
            try { accountService.addRoleToUser("user1", "USER"); } catch (Exception e) {}

            // Créer les catégories et plats
            if (categorieService.findAll().isEmpty()) {
                // CATÉGORIES
                Categorie entrees = categorieService.save(Categorie.builder().nomCategorie("Entrées").build());
                Categorie platsPrincipaux = categorieService.save(Categorie.builder().nomCategorie("Plats Principaux").build());
                Categorie desserts = categorieService.save(Categorie.builder().nomCategorie("Desserts").build());
                Categorie boissons = categorieService.save(Categorie.builder().nomCategorie("Boissons").build());

                // PLATS - ENTRÉES
                platService.save(Plat.builder().nomPlat("Salade César").description("Salade fraîche avec croûtons et parmesan croustillants").prix(8.5).categorie(entrees).imageUrl("https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Soupe du Jour").description("Soupe maison selon arrivage du marché").prix(6.0).categorie(entrees).imageUrl("https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Bâtonnets de Fromage").description("Délicieux bâtonnets de fromage fondant, frits à la perfection").prix(7.0).categorie(entrees).imageUrl("https://images.unsplash.com/photo-1531749668029-2db88e4b76ce?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Ailes de Poulet").description("Ailes de poulet épicées et croustillantes").prix(9.5).categorie(entrees).imageUrl("https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&auto=format&fit=crop").build());

                // PLATS - PLATS PRINCIPAUX
                platService.save(Plat.builder().nomPlat("Poulet Rôti").description("Poulet entier rôti aux herbes méditerranéennes, juteux et savoureux").prix(18.5).categorie(platsPrincipaux).imageUrl("https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Pasta Carbonara").description("Pâtes crémeuses au lard fumé avec sauce italienne authentique").prix(15.0).categorie(platsPrincipaux).imageUrl("https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Burger Premium").description("Double burger avec fromage fondu, bacon et sauce spéciale").prix(16.5).categorie(platsPrincipaux).imageUrl("https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Pizza Margherita").description("Pizza traditionnelle avec mozzarella fraîche et tomate").prix(14.0).categorie(platsPrincipaux).imageUrl("https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop").build());

                // PLATS - DESSERTS
                platService.save(Plat.builder().nomPlat("Tiramisu").description("Dessert italien au café et mascarpone, saveur authentique").prix(7.5).categorie(desserts).imageUrl("https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Brownies Chocolat").description("Brownies coulants au chocolat noir, irrésistible").prix(6.0).categorie(desserts).imageUrl("https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Cheesecake NY").description("Classique cheesecake new-yorkais avec base biscuitée").prix(8.0).categorie(desserts).imageUrl("https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Crème Brûlée").description("Crème brûlée avec sucre caramélisé crackling").prix(7.0).categorie(desserts).imageUrl("https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=600&auto=format&fit=crop").build());

                // PLATS - BOISSONS
                platService.save(Plat.builder().nomPlat("Eau Minérale").description("Eau minérale fraîche 50cl").prix(2.5).categorie(boissons).imageUrl("https://images.unsplash.com/photo-1608885898957-a599fb1b4665?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Coca-Cola").description("Coca-Cola frais 33cl").prix(2.5).categorie(boissons).imageUrl("https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Smoothie Fruits").description("Smoothie maison avec fruits frais et yaourt").prix(5.0).categorie(boissons).imageUrl("https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&auto=format&fit=crop").build());
                platService.save(Plat.builder().nomPlat("Milkshake Chocolat").description("Milkshake vanille-chocolat onctueux").prix(5.5).categorie(boissons).imageUrl("https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop").build());
            }
        };
    }

    private void createRoleIfNotExists(AccountService accountService, String role) {
        try {
            accountService.addNewRole(role);
        } catch (RuntimeException e) {
            if (!e.getMessage().contains("déjà existant")) {
                e.printStackTrace();
            }
        }
    }

    private void createUserIfNotExists(AccountService accountService, String username, String password, String email) {
        try {
            accountService.addNewUser(username, password, email, password);
        } catch (RuntimeException e) {
            if (!e.getMessage().contains("déjà existant")) {
                e.printStackTrace();
            }
        }
    }
}