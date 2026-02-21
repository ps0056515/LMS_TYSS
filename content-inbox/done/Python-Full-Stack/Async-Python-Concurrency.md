# Day 4: Python Full Stack - Async Python & Concurrency

## Lesson: async/await and Concurrency

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Scenario:**  
You're building an internal dashboard that aggregates data from four microservices: user profiles, orders, inventory, and analytics. Each service exposes a REST API. Fetching them sequentially takes 2+ seconds. Users complain about slow load times. Your manager asks you to speed it up without adding more servers. Async Python is the answer.

---

**Description:**  
When your Python program waits on I/O—network calls, file reads, database queries—the CPU sits idle. Traditional synchronous code blocks the whole thread until each request completes. With async/await, you can start many I/O operations concurrently and yield control while waiting. The event loop switches between coroutines, so when one is blocked waiting for a response, others can run.

Async is ideal for I/O-bound workloads: APIs, databases, file systems. It is not for CPU-bound work (number crunching, image processing)—use multiprocessing for that. If you're using a library that blocks (e.g., requests instead of aiohttp), the event loop stalls; use threading or an async-native library.

---

**Key points:**
- Use async def and await for non-blocking I/O. Any function that awaits must be async; call it with await from another async function or asyncio.run() at the top level.
- Run concurrent coroutines with asyncio.gather() to fan out multiple tasks and await them together—ideal for fetching several URLs or querying multiple DB connections.
- Understand the event loop and when it helps: one thread, cooperative multitasking. It shines when most time is spent waiting on I/O, not computing.
- Use aiohttp for async HTTP requests. requests is blocking; aiohttp provides ClientSession and async with session.get(url) for non-blocking calls.
- Know when to use threading or multiprocessing instead: threading for I/O when you must use blocking libs; multiprocessing for CPU-bound parallel work.

---

**Summary:**  
async/await gives you concurrency for I/O-bound tasks without threads. Declare async def, await I/O operations, and use asyncio.gather() to run many tasks at once. The event loop switches between coroutines when they yield (at await). Use aiohttp, asyncpg, or similar async-native libraries—avoid blocking calls inside async code.

For CPU-bound work (heavy math, image processing), prefer multiprocessing. For I/O with blocking libraries you can't replace, use threading. Choose the right tool: async for I/O, multiprocessing for CPU, threading as a fallback.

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

**Progressive levels:**
- Level 1: Write a single async function, run it with asyncio.run(main())
- Level 2: Fetch 3–5 URLs concurrently with asyncio.gather() and measure the time saved
- Level 3: Add error handling (try/except, asyncio.wait with return_exceptions) and timeout

---

**Industry context:**  
FastAPI is async-native; Django added async views in 3.1. Production Python services (Stripe, Dropbox, Instagram) use async for high-throughput APIs. aiohttp and httpx are the standard async HTTP clients; avoid requests in async code.

---

**Pitfalls to avoid:**
- Using await in sync code—await must be inside an async def. You cannot await from a normal function; use asyncio.run() at the entry point.
- Blocking the event loop with CPU-heavy or blocking calls—time.sleep(), requests.get(), or heavy computation freeze the loop. Use asyncio.sleep(), aiohttp, and run CPU work in a thread pool (run_in_executor) or separate process.
- Mixing sync and async in the same call chain carelessly—calling sync code from async (or vice versa) without run_in_executor or run_sync can cause deadlocks or blocking. Design clear boundaries.

---

**Exercise:**  
Write an async function that fetches 3 URLs concurrently and returns their combined length. Run with asyncio.run(). Use aiohttp; include a timeout of 5 seconds per request.

---

**Starter code:**
```python
import asyncio
import aiohttp

async def fetch_and_length(session, url):
    # TODO: GET url, return len of response text
    pass

async def main():
    urls = [
        'https://httpbin.org/delay/1',
        'https://httpbin.org/delay/1',
        'https://httpbin.org/delay/1'
    ]
    # TODO: Create session, fetch all 3 concurrently, return sum of lengths
    pass

if __name__ == '__main__':
    result = asyncio.run(main())
    print(f'Combined length: {result}')
```

---

**Hints:**
- Use async with aiohttp.ClientSession() as session, then async with session.get(url, timeout=5) as resp
- Use asyncio.gather(*[fetch_and_length(session, u) for u in urls])
- sum() the list of lengths returned by gather

---

**Solution:**
```python
import asyncio
import aiohttp

async def fetch_and_length(session, url):
    timeout = aiohttp.ClientTimeout(total=5)
    async with session.get(url, timeout=timeout) as resp:
        text = await resp.text()
        return len(text)

async def main():
    urls = [
        'https://httpbin.org/delay/1',
        'https://httpbin.org/delay/1',
        'https://httpbin.org/delay/1'
    ]
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_and_length(session, u) for u in urls]
        lengths = await asyncio.gather(*tasks)
    return sum(lengths)

if __name__ == '__main__':
    result = asyncio.run(main())
    print(f'Combined length: {result}')
```

---

**Quiz:**
- Q: Where can you use await? | Only inside an async def function* | Anywhere in Python | Only at module level
- Q: What does asyncio.gather() do? | Runs coroutines concurrently and returns their results* | Runs them one by one | Creates new threads
- Q: Which library is blocking and should be avoided in async code? | requests* | aiohttp | httpx
- Q: For CPU-bound work, what should you use instead of async? | multiprocessing* | threading | asyncio
- Q: What happens if you call time.sleep(5) inside an async function? | Blocks the entire event loop* | Only blocks that coroutine | Nothing, it's async

---

**Resources (optional):**
- https://docs.python.org/3/library/asyncio.html
- https://realpython.com/async-io-python/
