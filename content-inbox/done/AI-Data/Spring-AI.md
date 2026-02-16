# Day 3: AI - Data - Spring AI

## Lesson: Spring AI Integration

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Integrate LLMs into Spring Boot with Spring AI: ChatClient, embeddings, vector stores.

---

**Key points:**
- Configure ChatClient with OpenAI or other providers
- Use embeddings for semantic search
- Store and retrieve from vector stores (PGvector, Pinecone)
- Model-agnostic configuration

---

**Summary:**  
Spring AI provides Java-native LLM integration. Swap providers via config.

---

**Pitfalls to avoid:**
- Hardcoding API keys
- No timeout configuration
- Wrong model names

---

**Code example:**
```java
@Bean
ChatClient chatClient(ChatClient.Builder builder) {
  return builder.build();
}
// Use in service
String response = chatClient.prompt().user("Hello").call().content();
```

---

**Exercise:**  
Add Spring AI to a Spring Boot app. Create a REST endpoint that takes a prompt and returns the LLM response.

---

**Resources (optional):**
- https://docs.spring.io/spring-ai/reference/
- https://github.com/spring-projects/spring-ai
