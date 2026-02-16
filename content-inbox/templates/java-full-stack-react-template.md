# Day 1: Java Full Stack - React Integration

## Lesson: React with Spring Boot

**Duration:** 50 min
**Difficulty:** intermediate

---

**Description:**
Build a React frontend that consumes a Spring Boot REST API. Learn to configure CORS, handle authentication, and structure a full-stack Java + React application.

---

**Key points:**
- Create React app with Vite or Create React App
- Fetch data from Spring Boot API using fetch or axios
- Configure CORS on the Spring Boot backend
- Handle loading and error states in React
- Use environment variables for API base URL

---

**Summary:**
React runs in the browser and communicates with Spring Boot via HTTP. The backend must enable CORS for the frontend origin. Use REST endpoints and JSON for data exchange.

---

**Pitfalls to avoid:**
- Forgetting CORS configuration—browser blocks cross-origin requests
- Hardcoding API URLs—use env variables
- Not handling 401/403 in the frontend

---

**Code example:**
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
  @Override
  public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/api/**").allowedOrigins("http://localhost:3000");
  }
}
```

```javascript
const [data, setData] = useState([]);
useEffect(() => {
  fetch("/api/products").then(r => r.json()).then(setData);
}, []);
```

---

**Exercise:**
Build a React form that POSTs a new product to your Spring Boot API. Add validation and display success/error messages.

---

**Quiz:**
- Q: What does CORS stand for? | Cross-Origin Resource Sharing* | Cross-Origin Request Service | Cookie Origin Resource Sharing
- Q: Where does React run? | In the browser* | On the server | Both
- Q: Which HTTP method typically creates a resource? | POST* | GET | PUT
- Q: axios is used for what? | HTTP requests in JavaScript* | State management | Routing

---

**Resources:**
- https://react.dev/
- https://spring.io/guides/tutorials/react-and-spring-data-rest/
- https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
