# Day 8: AI - Data - RAG Fundamentals

## Lesson: Retrieval Augmented Generation

**Duration:** 55 min  
**Difficulty:** intermediate

---

**Scenario:**  
Your company has 500+ internal docs (runbooks, architecture decisions, support FAQs). Support agents spend hours searching. You need a chatbot that answers from these docs accurately—without hallucinating or making things up. RAG (Retrieval Augmented Generation) is the standard approach: retrieve relevant chunks, inject into the prompt, let the LLM answer grounded in that context.

---

**Description:**  
RAG pipelines solve the "LLM hallucination" problem by grounding responses in your own data. You embed documents into vectors, store them in a vector database, and at query time retrieve the most similar chunks. Those chunks become context in the prompt, so the LLM answers from your docs instead of its training data.

Chunk size matters: too large and you lose precision; too small and you lose context. Retrieval count (k) affects quality: too few results in incomplete answers; too many adds noise. Hybrid search (keyword + vector) often beats pure semantic search for technical docs.

---

**Key points:**
- Generate embeddings for documents using OpenAI, Cohere, or open-source models. Chunk text first (e.g., 500 tokens with overlap) so embeddings represent coherent units.
- Store vectors in a vector store (Chroma, Pinecone, PGvector, Weaviate). Index by embedding; support similarity search.
- Retrieve top-k by similarity for the user query. Re-rank if needed to improve precision.
- Inject retrieved context into the prompt as "Use this context to answer. If the answer isn't in the context, say so."
- Tune chunk size and retrieval count. Monitor retrieval quality in production—irrelevant context degrades answers.

---

**Summary:**  
RAG reduces hallucinations by grounding the LLM in your data. The flow: embed, store, retrieve, augment. Chunk size and k affect quality; hybrid search can improve over naive vector search. Monitor retrieval metrics in production.

---

**Industry context:**  
Used by enterprise chatbots, internal search, and document Q&A. LangChain and LlamaIndex provide RAG abstractions. Pinecone, Weaviate, and pgvector are common vector stores.

---

**Pitfalls to avoid:**
- Chunks too large—lose precision; retrieval returns broad, less relevant segments.
- Wrong k—too few and answers are incomplete; too many and irrelevant context confuses the model.
- Injecting irrelevant context—always instruct the LLM to say "I don't know" when context doesn't contain the answer.

---

**Progressive levels:**
- Level 1: Build a basic RAG pipeline with one document and a simple query.
- Level 2: Chunk a multi-page PDF, tune k and chunk size, compare answers.
- Level 3: Add hybrid search, re-ranking, and evaluate retrieval quality with a test set.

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
