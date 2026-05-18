package com.example.smartmenu.controller;

import com.example.smartmenu.service.CategorieService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@AllArgsConstructor
public class CommandeController {

    private CategorieService categorieService;

    @GetMapping("/user/menu")
    public String publicMenu(Model model) {
        model.addAttribute("categories", categorieService.findAll());
        return "user/menu";
    }
}
