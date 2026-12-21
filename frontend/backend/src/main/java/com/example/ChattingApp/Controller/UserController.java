package com.example.ChattingApp.Controller;


import com.example.ChattingApp.Dto.UserResponse;
import com.example.ChattingApp.Entities.User;
import com.example.ChattingApp.Service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/get-user/{id}")
    public ResponseEntity<?> getUser(@PathVariable String id) {

        Optional<User> optionalUser = userService.getUserById(id);

        if (optionalUser.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = optionalUser.get();

        UserResponse response = new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getProfilePicture()
        );

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete-user/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {

        userService.deleteUserById(id);

        return ResponseEntity.noContent().build();
    }

    @PutMapping("/update-user/{id}")
    public ResponseEntity<?> updateUser(
            @PathVariable String id,
            @RequestBody User user) {

        user.setId(id);
        userService.updateUser(user);

        return ResponseEntity.ok(user);
    }
    @GetMapping("/get-user-by-username/{username}")
    public ResponseEntity<?> getUserByUsername(
            @PathVariable String username) {

        Optional<User> optionalUser =
                userService.getUserByUsername(username);

        if (optionalUser.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = optionalUser.get();

        UserResponse response = new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getProfilePicture()

        );
        return ResponseEntity.ok(response);
    }
}