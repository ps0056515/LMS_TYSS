# Day 1: AI - Data - Prompt Engineering Pro

## Lesson: Few-Shot, Chain-of-Thought, and Structured Output

**Duration:** 50 min
**Difficulty:** intermediate

---

**Description:**
Advanced prompt techniques improve LLM reliability. Use few-shot examples to demonstrate desired format and behavior. Apply chain-of-thought for reasoning tasks. Elicit structured output (JSON) for parsing. Handle edge cases and reduce hallucinations.

---

**Key points:**
- Few-shot: 1-5 examples in prompt to steer output format and style
- Chain-of-thought: "Let's think step by step" for math and logic
- Structured output: request JSON schema; parse and validate
- System vs user messages: separate instructions from content

---

**Summary:**
Few-shot teaches by example. CoT improves reasoning. Structured output enables reliable parsing. Clear instructions and examples beat vague prompts.

---

**Pitfalls to avoid:**
- Too many few-shot examples—tokens and cost grow
- Expecting perfect JSON without validation
- Vague instructions ("be helpful")
- Not handling model refusal or off-topic responses

---

**Code example:**
```python
# Few-shot + structured output
prompt = """
Classify the sentiment of product reviews as positive, negative, or neutral.

Review: "The product arrived quickly and works great!"
Sentiment: positive

Review: "Broken on arrival. Waste of money."
Sentiment: negative

Review: "The product was delivered."
Sentiment: neutral

Review: "Amazing quality, will buy again!"
Sentiment: positive

Review: "{user_review}"
Sentiment: (respond with one word only)
"""

# Chain-of-thought
reasoning_prompt = """
Solve step by step. Show your reasoning.

Question: If a train travels 120 km in 2 hours, how far in 5 hours?
"""
```

---

**Exercise:**
Build a product classifier: 3 few-shot examples, output JSON {sentiment, confidence}. Add a math word problem with CoT. Parse and validate the JSON response.

---

**Quiz:**
- Q: Few-shot learning provides what? | Examples of desired input-output* | More tokens | Faster response
- Q: Chain-of-thought improves what? | Reasoning and multi-step tasks* | Speed | Cost
- Q: Structured output helps with what? | Reliable parsing (e.g. JSON)* | Creativity | Length
- Q: System message typically contains what? | Instructions, persona, constraints* | User query | History
- Q: Too many few-shot examples can cause what? | Token limit, cost, context dilution* | Better accuracy | Faster
- Q: "Let's think step by step" elicits what? | Explicit reasoning before answer* | Shorter answer | Code
- Q: Why validate JSON from LLM? | Model may produce invalid JSON* | Always valid | Security
- Q: Vague prompt "be helpful" leads to what? | Inconsistent, unpredictable output* | Best results | Speed

---

**Resources:**
- https://www.promptingguide.ai/
- https://platform.openai.com/docs/guides/prompt-engineering
- https://arxiv.org/abs/2201.11903 (Chain-of-Thought)
