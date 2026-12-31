package org.jsp.departmentemployee.service;

import org.jsp.departmentemployee.dto.LoginRequest;
import org.jsp.departmentemployee.dto.RegisterRequest;
import org.jsp.departmentemployee.dto.Userdto;
import org.jsp.departmentemployee.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public String register(RegisterRequest request) {

        if (request.getEmail() == null ||
            request.getPassword() == null ||
            request.getConfirmPassword() == null) {

            throw new RuntimeException("All fields are required");
        }

        String email = request.getEmail().trim().toLowerCase();

        if (email.isEmpty() || request.getPassword().isBlank()) {
            throw new RuntimeException("All fields are required");
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Passwords do not match");
        }

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already registered");
        }

        Userdto user = new Userdto();

        user.setEmail(email);
        user.setPassword(request.getPassword());

        userRepository.save(user);

        return "Registration successful";
    }

    public String login(LoginRequest request) {

        if (request.getEmail() == null ||
            request.getPassword() == null) {

            throw new RuntimeException("Email and password are required");
        }

        String email = request.getEmail().trim().toLowerCase();

        Userdto user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("Invalid email or password"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return "Login successful";
    }
}