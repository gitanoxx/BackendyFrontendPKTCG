package com.pokemart.tcg.service;

import com.pokemart.tcg.dto.*;
import com.pokemart.tcg.model.User;
import com.pokemart.tcg.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public AuthResponse register(RegisterRequest request) {
        // Validaciones
        if (request.getUsername() == null || request.getPassword() == null || request.getConfirmPassword() == null) {
            return new AuthResponse(false, "Todos los campos son obligatorios.", null);
        }

        if (request.getUsername().length() < 3) {
            return new AuthResponse(false, "El nombre de usuario debe tener al menos 3 caracteres.", null);
        }

        if (request.getPassword().length() < 4) {
            return new AuthResponse(false, "La contraseña debe tener al menos 4 caracteres.", null);
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return new AuthResponse(false, "Las contraseñas no coinciden.", null);
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            return new AuthResponse(false, "El nombre de usuario ya existe.", null);
        }

        // Crear usuario
        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setPassword(request.getPassword()); // En producción, usar BCrypt
        newUser.setDinero(30000);

        User savedUser = userRepository.save(newUser);

        UserDTO userDTO = new UserDTO(savedUser.getId(), savedUser.getUsername(), savedUser.getDinero());
        return new AuthResponse(true, "Registro exitoso. ¡Bienvenido a PokeMart!", userDTO);
    }

    public AuthResponse login(LoginRequest request) {
        if (request.getUsername() == null || request.getPassword() == null) {
            return new AuthResponse(false, "Por favor, complete todos los campos.", null);
        }

        User user = userRepository.findByUsername(request.getUsername())
                .orElse(null);

        if (user == null || !user.getPassword().equals(request.getPassword())) {
            return new AuthResponse(false, "Usuario o contraseña incorrectos.", null);
        }

        UserDTO userDTO = new UserDTO(user.getId(), user.getUsername(), user.getDinero());
        return new AuthResponse(true, "¡Bienvenido de vuelta, " + user.getUsername() + "!", userDTO);
    }

    public User getUserById(Long userId) {
        return userRepository.findById(userId).orElse(null);
    }

    public List<UserDTO> getAllUsers() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(user -> new UserDTO(user.getId(), user.getUsername(), user.getDinero()))
                .collect(java.util.stream.Collectors.toList());
    }

    public UserDTO getUserDTOById(Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return null;
        }
        return new UserDTO(user.getId(), user.getUsername(), user.getDinero());
    }

    public UserDTO updateUser(Long userId, java.util.Map<String, Object> updates) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return null;
        }

        if (updates.containsKey("username")) {
            String newUsername = (String) updates.get("username");
            // Verificar que el nuevo username no exista ya
            if (!user.getUsername().equals(newUsername) && userRepository.existsByUsername(newUsername)) {
                return null;
            }
            user.setUsername(newUsername);
        }

        if (updates.containsKey("password")) {
            user.setPassword((String) updates.get("password"));
        }

        if (updates.containsKey("dinero")) {
            user.setDinero((Integer) updates.get("dinero"));
        }

        User savedUser = userRepository.save(user);
        return new UserDTO(savedUser.getId(), savedUser.getUsername(), savedUser.getDinero());
    }

    public boolean deleteUser(Long userId) {
        if (!userRepository.existsById(userId)) {
            return false;
        }
        userRepository.deleteById(userId);
        return true;
    }
}
