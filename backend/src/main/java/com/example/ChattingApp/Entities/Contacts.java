package com.example.ChattingApp.Entities;


import lombok.Data;
import org.springframework.data.annotation.Id;

import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;




@Data
@Document(collection ="contacts")
public class Contacts {

   @Id
   private String id;
   private String contactUserId;
   private LocalDateTime createdAt;

}
