# Day 6: AI - Data - Agentic AI

## Lesson: AI Agents

**Duration:** 50 min  
**Difficulty:** advanced

---

**Description:**  
Build AI agents: LLM + tools + reasoning loop. ReAct pattern, tool design, orchestration.

---

**Key points:**
- Define agents as LLM + tools + loop
- Understand ReAct (Reason, Act, Observe)
- Design tools with clear inputs/outputs
- Use LangChain or LlamaIndex for orchestration
- Limit tool calls to prevent infinite loops

---

**Summary:**  
Agents use LLMs to decide and tools to act. ReAct structures the loop. Design tools for safety and clarity.

---

**Pitfalls to avoid:**
- Infinite agent loops
- Unbounded tool calls
- Unsafe or overly broad tools

---

**Code example:**
```python
agent = create_react_agent(llm, tools, prompt)
result = agent.invoke({"input": "What is the weather in NYC?"})
```

---

**Exercise:**  
Build an agent with 2 tools (e.g., search, calculator). Test with a multi-step query.

---

**Resources (optional):**
- https://python.langchain.com/
- https://www.llamaindex.ai/
