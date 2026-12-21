package com.example.ChattingApp;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ChattingApplication {

    private static final Logger log = LoggerFactory.getLogger(ChattingApplication.class);

    public static void main(String[] args) {
		SpringApplication.run(ChattingApplication.class, args);
		log.info("hello world");
	}

}
