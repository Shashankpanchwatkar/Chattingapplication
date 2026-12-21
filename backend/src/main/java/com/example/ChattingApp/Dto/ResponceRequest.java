package com.example.ChattingApp.Dto;

import java.time.LocalDateTime;


public record ResponceRequest(
         String conversationId
        ,String message
        ,String senderId
        ,String Id
        ,String createdAt
        ,LocalDateTime timeStamp) {
}
