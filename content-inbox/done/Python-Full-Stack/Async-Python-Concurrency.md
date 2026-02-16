# Day 4: Python Full Stack - Async Python & Concurrency

## Lesson: async/await and Concurrency

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Master Python's asyncio: async/await, event loop, concurrent tasks, and when to use async vs threading vs multiprocessing.

---

**Key points:**
- Use async def and await for non-blocking I/O
- Run concurrent coroutines with asyncio.gather
- Understand the event loop and when it helps
- Use aiohttp for async HTTP requests
- Know when to use threading or multiprocessing instead

---

**Summary:**  
async/await is for I/O-bound concurrency. threading for I/O with blocking libs; multiprocessing for CPU-bound work.

---

**Pitfalls to avoid:**
- Using await in sync code—must be inside async def
- Blocking the event loop with CPU-heavy or blocking calls
- Mixing sync and async in the same call chain carelessly

---

**Code example:**
```python
import asyncio
import aiohttp

async def fetch(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as resp:
            return await resp.text()

async def main():
    results = await asyncio.gather(
        fetch('https://api.example.com/a'),
        fetch('https://api.example.com/b')
    )
    return results
```

---

**Exercise:**  
Write an async function that fetches 3 URLs concurrently and returns their combined length. Run with asyncio.run().

---

**Resources (optional):**
- https://docs.python.org/3/library/asyncio.html
- https://realpython.com/async-io-python/
