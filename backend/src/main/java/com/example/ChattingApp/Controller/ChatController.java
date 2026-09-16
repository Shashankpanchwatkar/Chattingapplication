package com.example.ChattingApp.Controller;

import com.example.ChattingApp.Dto.MessageRequest;
import com.example.ChattingApp.Entities.Conversation;
import com.example.ChattingApp.Entities.Message;
import com.example.ChattingApp.Service.ConversationService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ConversationService conversationService;



    @MessageMapping("/chat.send")
    @SendTo("/topic/messages")
    public Conversation sendMessage(MessageRequest request) {

        return conversationService.addMessage(
                request.conversationId(),
                request.senderId(),
                request.message()
        );
    }



    @MessageMapping("/chat.history")
    @SendTo("/topic/history")
    public List<Message> getMessageHistory(String conversationId) {

        return conversationService.getMessageHistory(
                conversationId
        );

    }
}