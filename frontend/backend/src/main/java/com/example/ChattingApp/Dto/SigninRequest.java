package com.example.ChattingApp.Dto;


import jakarta.validation.constraints.NotNull;

public record SigninRequest(@NotNull String username,
                            @NotNull String password){}

