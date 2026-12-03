
package com.orderflow.backend.notification.telegram;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class TelegramNotificationService {

    private final RestClient restClient;
    private final String chatId;

    public TelegramNotificationService(
            RestClient.Builder builder,
            @Value("${telegram.bot.token}") String token,
            @Value("${telegram.bot.chat-id}") String chatId) {
        this.restClient = builder
                .baseUrl("https://api.telegram.org/bot" + token)
                .build();

        this.chatId = chatId;
    }

    public void sendMessage(String message) {
        restClient.post()
                .uri("/sendMessage")
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of(
                        "chat_id", chatId,
                        "text", message))
                .retrieve()
                .toBodilessEntity();
    }
}
