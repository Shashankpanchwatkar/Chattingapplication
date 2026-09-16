package com.example.ChattingApp.Repository;

import com.example.ChattingApp.Entities.Conversation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.util.List;

public interface ConversationRepository
        extends MongoRepository<Conversation, String> {

    @Query("{ 'participants': { '$all': ?0 } }")
    List<Conversation> findByParticipants(
            List<String> participants
    );



    List<Conversation> findByParticipantsContaining(
            String userId
    );
}