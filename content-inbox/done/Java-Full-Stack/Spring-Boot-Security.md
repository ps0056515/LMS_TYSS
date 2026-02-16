# Day 1: Java Full Stack - Spring Boot Security

## Lesson: Securing REST APIs with JWT and OAuth2

**Duration:** 55 min
**Difficulty:** intermediate

---

**Description:**
Production-ready APIs require authentication and authorization. Learn to secure Spring Boot REST APIs using JWT (JSON Web Tokens), OAuth2, and Spring Security. You'll implement stateless auth, role-based access, CORS configuration, and protect against common vulnerabilities like CSRF and injection.

---

**Key points:**
- Configure Spring Security with JWT filters and custom authentication
- Use @PreAuthorize and @Secured for method-level authorization
- Configure CORS for cross-origin requests from frontends
- Understand the difference between authentication (who) and authorization (what)
- Store and validate JWTs; handle token refresh flows

---

**Summary:**
Spring Security provides filters, authentication managers, and security context. JWT enables stateless auth—the server validates the token without storing sessions. OAuth2 delegates auth to identity providers. Always use HTTPS in production and never log tokens.

---

**Pitfalls to avoid:**
- Storing JWTs in localStorage (XSS risk)—prefer httpOnly cookies for sensitive apps
- Not validating token expiration or signature on every request
- Exposing stack traces or config in error responses
- Forgetting to disable default Spring Security form login for pure REST APIs

---

**Code example:**
```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(csrf -> csrf.disable())  // or configure for REST + CSRF token
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/public/**").permitAll()
            .requestMatchers("/api/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
        .build();
  }
}
```

---

**Exercise:**
Build a secured `/api/users` endpoint that returns the current user's profile. Add an admin endpoint `/api/admin/stats` that only admins can access. Use JWT from the Authorization header.

---

**Quiz:**
- Q: What does JWT stand for? | JSON Web Token* | Java Web Token | JavaScript Web Token
- Q: Which Spring Security class validates JWT on each request? | OncePerRequestFilter or custom Filter* | Controller | Service
- Q: Why use STATELESS session creation? | No server-side session; scales horizontally* | Faster login | Simpler config
- Q: What is the risk of storing JWT in localStorage? | XSS can steal the token* | Slower performance | CORS issues
- Q: @PreAuthorize is used for what? | Method-level authorization* | Authentication | CORS
- Q: Which HTTP header typically carries the JWT? | Authorization: Bearer <token>* | X-Auth-Token | Cookie
- Q: What does CSRF protect against? | Cross-site request forgery* | SQL injection | XSS
- Q: OAuth2 is primarily for what? | Delegating authentication to an identity provider* | Encrypting data | Caching

---

**Resources:**
- https://spring.io/projects/spring-security
- https://jwt.io/
- https://docs.spring.io/spring-security/reference/servlet/oauth2/index.html
