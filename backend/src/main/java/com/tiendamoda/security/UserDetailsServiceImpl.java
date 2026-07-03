package com.tiendamoda.security;
import com.tiendamoda.entity.Usuario;
import com.tiendamoda.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class UserDetailsServiceImpl implements UserDetailsService {
    @Autowired private UsuarioRepository repo;
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Usuario u = repo.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado: "+email));
        return new org.springframework.security.core.userdetails.User(
            u.getEmail(), u.getPassword(),
            List.of(new SimpleGrantedAuthority("ROLE_"+u.getRol().toUpperCase())));
    }
}