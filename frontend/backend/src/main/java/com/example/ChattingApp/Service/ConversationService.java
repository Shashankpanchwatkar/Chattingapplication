package com.example.ChattingApp.Service;

import com.example.ChattingApp.Entities.Conversation;
import com.example.ChattingApp.Entities.Message;
import com.example.ChattingApp.Repository.ConversationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ConversationService {

    private final ConversationRepository conversationRepository;


    // Create conversation
    public Conversation createConversation(
            List<String> participants) {

        Conversation conversation = new Conversation();

        conversation.setParticipants(participants);

        conversation.setMessages(
                new ArrayList<>()
        );

        conversation.setCreatedAt(
                LocalDateTime.now()
        );

        conversation.setUpdatedAt(
                LocalDateTime.now()
        );

        return conversationRepository.save(
                conversation
        );
    }


    // Add a message
    public Conversation addMessage(
            String conversationId,
            String senderId,
            String messageText) {

        Conversation conversation =
                conversationRepository
                        .findById(conversationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Conversation not found"
                                )
                        );

        Message message = new Message();

        message.setId(
                UUID.randomUUID().toString()
        );

        message.setSenderId(senderId);

        message.setMessage(messageText);

        message.setTimeStamp(
                LocalDateTime.now()
        );

        conversation.getMessages().add(message);

        conversation.setUpdatedAt(
                LocalDateTime.now()
        );

        return conversationRepository.save(
                conversation
        );
    }


    // Get message history
    public List<Message> getMessageHistory(
            String conversationId) {

        Conversation conversation =
                conversationRepository
                        .findById(conversationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Conversation not found"
                                )
                        );

        return conversation.getMessages();
    }


    // Delete message
    public Conversation deleteMessage(
            String conversationId,
            String messageId) {

        Conversation conversation =
                conversationRepository
                        .findById(conversationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Conversation not found"
                                )
                        );

        boolean removed =
                conversation.getMessages()
                        .removeIf(message ->
                                message.getId()
                                        .equals(messageId)
                        );

        if (!removed) {

            throw new RuntimeException(
                    "Message not found"
            );
        }

        conversation.setUpdatedAt(
                LocalDateTime.now()
        );

        return conversationRepository.save(
                conversation
        );
    }



    public Conversation getOrCreateConversation(
            String user1Id,
            String user2Id) {

        List<String> participants =
                List.of(
                        user1Id,
                        user2Id
                );

        List<Conversation> conversations =
                conversationRepository
                        .findByParticipants(
                                participants
                        );

        if (!conversations.isEmpty()) {

            return conversations.get(0);
        }

        return createConversation(
                participants
        );
    }



    public List<Conversation> getMyConversations(
            String userId) {

        return conversationRepository
                .findByParticipantsContaining(
                        userId
                );
    }
}