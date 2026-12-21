package com.example.ChattingApp.Service;

import com.example.ChattingApp.Entities.User;
import com.example.ChattingApp.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User addUser(User user) {
        return userRepository.save(user);
    }

    public Optional<User> getUserById(String id) {
        return userRepository.findById(id);
    }

    public void deleteUserById(String id) {

        if (userRepository.existsById(id)) {

            userRepository.deleteById(id);

            log.info(
                    "User with id {} deleted successfully",
                    id
            );

        } else {

            log.info(
                    "User with id {} not found",
                    id
            );
        }
    }

    public void updateUser(User user) {

        if (userRepository.findById(String.valueOf(user.getId())).isPresent()) {

            userRepository.save(user);

            log.info(
                    "User with id {} updated successfully",
                    user.getId()
            );

        } else {

            log.info(
                    "User with id {} not found",
                    user.getId()
            );
        }
    }
    public Optional<User> getUserByUsername(String username) {

        return userRepository.findByUsername(username);
    }
}