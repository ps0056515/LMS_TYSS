# Day 7: AI - Data - MCP

## Lesson: Model Context Protocol

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Use MCP for sharing tools and resources between AI clients (Claude, Cursor) and servers.

---

**Key points:**
- Understand MCP servers and clients
- Expose tools and resources
- Connect clients (IDE, chatbots) to MCP servers
- Use stdio or HTTP transport

---

**Summary:**  
MCP standardizes how AI tools and context are shared. Used by Cursor, Claude, and other clients.

---

**Pitfalls to avoid:**
- Wrong MCP version compatibility
- Large resource payloads
- No authentication for sensitive tools

---

**Code example:**
```
# MCP server exposes tools
# Client connects and invokes tools
# Used by Claude, Cursor, etc.
```

---

**Exercise:**  
Create a simple MCP server that exposes one tool. Connect a client and invoke it.

---

**Resources (optional):**
- https://modelcontextprotocol.io/
- https://github.com/modelcontextprotocol
