package com.example.smartmenu.service;

import com.example.smartmenu.entities.AppRole;
import com.example.smartmenu.entities.AppUser;

public interface AccountService {
    AppUser addNewUser(String username, String password, String email, String confirmPassword);
    AppRole addNewRole(String role);
    void addRoleToUser(String username, String role);
    AppUser loadUserByUsername(String username);
}
