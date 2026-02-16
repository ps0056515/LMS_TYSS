# Day 8: AI - Data - RAG Fundamentals

## Lesson: Retrieval Augmented Generation

**Duration:** 55 min  
**Difficulty:** intermediate

---

**Description:**  
Build RAG pipelines: embed documents, store in vector DB, retrieve and augment prompts.

---

**Key points:**
- Generate embeddings for documents
- Store vectors in a vector store (Chroma, Pinecone, PGvector)
- Retrieve top-k by similarity for a query
- Inject retrieved context into the prompt
- Tune chunk size and retrieval count

---

**Summary:**  
RAG reduces hallucinations by grounding the LLM in your data. Embed, store, retrieve, augment.

---

**Pitfalls to avoid:**
- Chunks too large—lose precision
- Wrong k—too few or too many results
- Injecting irrelevant context

---

**Code example:**
```python
docs = vector_store.similarity_search(query, k=5)
context = "\n".join([d.page_content for d in docs])
prompt = f"Context: {context}\nQuestion: {query}"
```

---

**Exercise:**  
Build a RAG pipeline with your own documents. Query and compare with/without RAG.

---

**Resources (optional):**
- https://www.pinecone.io/
- https://python.langchain.com/docs/use_cases/question_answering/
