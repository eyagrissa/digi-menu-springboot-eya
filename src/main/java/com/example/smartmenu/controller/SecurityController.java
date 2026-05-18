package com.example.smartmenu.controller;

import com.example.smartmenu.entities.AppUser;
import com.example.smartmenu.service.AccountService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.security.Principal;
import java.util.Map;

@Controller
@AllArgsConstructor
public class SecurityController {

    private AccountService accountService;

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/pasautorise")
    public String pasAutorise() {
        return "pasautorise";
    }

    @GetMapping("/logout")
    public String logout(HttpServletRequest request, HttpServletResponse response) {
        org.springframework.security.core.Authentication auth = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (auth != null) {
            new org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler().logout(request, response, auth);
        }
        return "redirect:/login?logout";
    }

    @GetMapping("/api/profile")
    @ResponseBody
    public Map<String, Object> getProfile(Principal principal) {
        if (principal == null) return Map.of();
        AppUser user = accountService.loadUserByUsername(principal.getName());
        if (user == null) return Map.of();
        return Map.of(
            "username", user.getUserName(),
            "email", user.getEmail() != null ? user.getEmail() : "Non spécifié",
            "roles", user.getRoles().stream().map(r -> r.getRole()).toList()
        );
    }
}
