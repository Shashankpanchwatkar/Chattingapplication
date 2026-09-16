package com.example.ChattingApp.Entities;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.annotation.Collation;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.Collection;


//@Collation(Document=Contacts)
@Data
@Document(collection ="contacts")
public class Contacts {

   @Id
   private String id;
   private String ContactUserId;
   private LocalDateTime createdAt;

}
