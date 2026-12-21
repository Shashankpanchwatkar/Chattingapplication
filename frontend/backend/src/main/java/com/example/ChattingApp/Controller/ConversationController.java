package com.example.ChattingApp.Controller;

import com.example.ChattingApp.Dto.ConversationRequest;
import com.example.ChattingApp.Entities.Conversation;
import com.example.ChattingApp.Service.ConversationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/conversation")
@RequiredArgsConstructor
public class ConversationController {

    private final ConversationService conversationService;



    @PostMapping("/create")
    public Conversation createConversation(
            @RequestBody List<String> participants) {

        return conversationService.createConversation(
                participants
        );
    }



    @PostMapping("/get-or-create")
    public Conversation getOrCreateConversation(
            @RequestBody ConversationRequest request) {

        return conversationService.getOrCreateConversation(
                request.user1Id(),
                request.user2Id()
        );
    }



    @GetMapping("/my-conversations/{userId}")
    public List<Conversation> getMyConversations(
            @PathVariable String userId) {

        return conversationService.getMyConversations(
                userId
        );
    }



    @DeleteMapping("/delete-message/{conversationId}/{messageId}")
    public Conversation deleteMessage(
            @PathVariable String conversationId,
            @PathVariable String messageId) {

        return conversationService.deleteMessage(
                conversationId,
                messageId
        );
    }
}