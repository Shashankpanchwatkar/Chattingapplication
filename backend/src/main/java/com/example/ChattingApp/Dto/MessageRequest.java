package com.example.ChattingApp.Dto;


public record MessageRequest(
        String conversationId,
        String senderId,
        String message
) {
}
