package com.example.smartmenu.security;

import com.example.smartmenu.entities.AppUser;
import com.example.smartmenu.service.AccountService;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private AccountService accountService;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AppUser appUser = accountService.loadUserByUsername(username);

        if (appUser == null) {
            throw new UsernameNotFoundException("Utilisateur non trouvé : " + username);
        }

        String[] roles = appUser.getRoles()
                .stream()
                .map(r -> r.getRole())
                .toArray(String[]::new);

        return User.withUsername(appUser.getUserName())
                .password(appUser.getPassword())
                .roles(roles)
                .build();
    }
}
