package com.example.ChattingApp.Repository;


import com.example.ChattingApp.Entities.User;
import org.springframework.data.domain.Example;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.repository.support.Repositories;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User,String> {

    Optional<User> findUserById(String id);

    Optional<User> findByUsername(String Username);

    Optional<User> findByEmail(String Email);

    Optional<User> findByProfilePicture(String ProfilePicture);

    boolean existsByEmail(String Email);


    String existsUserByUsername(String username);
}