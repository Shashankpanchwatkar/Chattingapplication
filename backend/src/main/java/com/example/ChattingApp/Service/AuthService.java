package com.example.ChattingApp.Service;


import com.example.ChattingApp.Dto.SigninRequest;
import com.example.ChattingApp.Dto.SignupRequest;
import com.example.ChattingApp.Dto.UserResponse;
import com.example.ChattingApp.Entities.User;
import com.example.ChattingApp.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.time.Instant;

@Slf4j
@Service
@RequiredArgsConstructor

public class AuthService {



    private final JwtEncoder jwtEncoder;


    private final UserRepository userRepository;

    private final   PasswordEncoder passwordEncoder;

    private final UserService userService;



    public ResponseEntity<String> signup(SignupRequest signupRequest) {

        try {

            if (userRepository
                    .findByUsername(signupRequest.username())
                    .isPresent()) {

                log.warn("Signup failed. Username already exists: {}",
                        signupRequest.username());

                return ResponseEntity
                        .badRequest()
                        .body("User already exists");
            }

            User user = new User();

            user.setUsername(signupRequest.username());
            user.setEmail(signupRequest.email());
            user.setPassword(
                    passwordEncoder.encode(signupRequest.password())
            );

            userRepository.save(user);

            log.info("User {} registered successfully",
                    signupRequest.username());





        } catch (Exception e) {

            log.error("Error while registering user: {}",
                    signupRequest.username(), e);

            return ResponseEntity
                    .internalServerError()
                    .body("Something went wrong");
        }
        return ResponseEntity.ok().build();
    }

    public ResponseEntity<String> signin(SigninRequest signinRequest) {

        try {

            User user = userRepository
                    .findByUsername(signinRequest.username())
                    .orElseThrow(() ->
                            new RuntimeException("User not found"));

            if (!passwordEncoder.matches(
                    signinRequest.password(),
                    user.getPassword())) {

                log.warn("Login failed: incorrect password for username {}",
                        signinRequest.username());

                return ResponseEntity
                        .status(401)
                        .body("Invalid username or password");
            }


            String token = generateToken(user);

            log.info("User {} logged in successfully",
                    signinRequest.username());

            return ResponseEntity
                    .ok(token);

        } catch (Exception e) {

            log.error("Error during login for username {}",
                    signinRequest.username(), e);

            return ResponseEntity
                    .internalServerError()
                    .body("Something went wrong");
        }
    }
    private String generateToken(User user) {

        Instant now = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(user.getUsername())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(3600))
                .build();

        return jwtEncoder
                .encode(JwtEncoderParameters.from(claims))
                .getTokenValue();
    }







    


    
}
