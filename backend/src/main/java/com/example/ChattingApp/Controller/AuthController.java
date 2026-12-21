package com.example.ChattingApp.Controller;


import com.example.ChattingApp.Dto.SigninRequest;
import com.example.ChattingApp.Dto.SignupRequest;
import com.example.ChattingApp.Service.AuthService;
import lombok.RequiredArgsConstructor;


import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor

public class AuthController {

    private final AuthService authService;




    @PostMapping("/signup")
    public ResponseEntity<String> signup(
            @RequestBody SignupRequest request) {

        return authService.signup(request);
    }

   @PostMapping("/signin")
    public ResponseEntity<String> signin(
            @RequestBody SigninRequest request
   )
   {
       return authService.signin(request);
   }



}
