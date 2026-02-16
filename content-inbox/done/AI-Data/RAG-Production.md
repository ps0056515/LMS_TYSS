# Day 1: AI - Data - RAG Production

## Lesson: Chunking, Embeddings, and Retrieval at Scale

**Duration:** 60 min
**Difficulty:** advanced

---

**Description:**
Production RAG (Retrieval-Augmented Generation) requires robust chunking, embedding models, vector stores, and retrieval strategies. Learn semantic chunking, embedding normalization, hybrid search, and reranking for accurate, low-latency QA systems.

---

**Key points:**
- Chunk by semantic boundaries (paragraphs, sections); overlap for context
- Choose embedding model (OpenAI, Cohere, open-source) for your domain
- Use vector DB (Pinecone, Weaviate, pgvector) for similarity search
- Hybrid: combine keyword (BM25) with vector for better recall
- Rerank top-k results before sending to LLM

---

**Summary:**
RAG = retrieve relevant docs + generate with LLM. Chunking affects retrieval quality. Embeddings capture meaning. Hybrid + rerank improves over naive vector search. Monitor retrieval quality in production.

---

**Pitfalls to avoid:**
- Chunks too small—lose context; too large—noise
- Not normalizing embeddings when using cosine similarity
- Sending too many chunks to LLM—context limit and cost
- Ignoring relevance—retrieving irrelevant docs degrades output

---

**Code example:**
```python
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Pinecone

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
    separators=["\n\n", "\n", ". ", " "]
)
chunks = splitter.split_documents(docs)
embeddings = OpenAIEmbeddings()
vectorstore = Pinecone.from_documents(chunks, embeddings, index_name="docs")
results = vectorstore.similarity_search(query, k=5)
```

---

**Exercise:**
Build a RAG pipeline: load a PDF, chunk with overlap, embed with OpenAI or sentence-transformers, store in Chroma or in-memory. Query and retrieve top 3 chunks. Pass to an LLM. Compare output with and without reranking.

---

**Quiz:**
- Q: RAG stands for what? | Retrieval-Augmented Generation* | Random Answer Generation | Reference And Generate
- Q: Why use chunk overlap? | Preserve context across boundaries* | Reduce size | Speed
- Q: Embedding models output what? | Dense vectors that capture meaning* | Tokens | Keywords
- Q: Hybrid search combines what? | Keyword (BM25) + vector similarity* | Two vector models | SQL + vector
- Q: Reranking improves what? | Precision of top results before LLM* | Speed | Cost
- Q: Cosine similarity requires what? | Normalized embeddings* | Same length | Integers
- Q: Chunk too small causes what? | Lost context, fragmented meaning* | Faster | Cheaper
- Q: Vector DB is used for what? | Similarity search at scale* | Transactions | Analytics

---

**Resources:**
- https://python.langchain.com/docs/use_cases/question_answering/
- https://www.pinecone.io/
- https://www.sbert.net/
