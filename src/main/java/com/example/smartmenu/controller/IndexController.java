package com.example.smartmenu.controller;

import com.example.smartmenu.service.CategorieService;
import com.example.smartmenu.service.PlatService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@AllArgsConstructor
public class IndexController {

    private CategorieService categorieService;
    private PlatService platService;

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("categories", categorieService.findAll());
        model.addAttribute("plats", platService.findAll());
        return "index";
    }
}