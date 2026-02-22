# Load Test: 50 Students

Simulates 50 job-seeking students (Python Full Stack, Java Full Stack, UI/UX) logging in and using the platform in parallel.

## Setup

```bash
# 1. Seed 50 student accounts (run once)
npm run seed-students

# 2. Start backend with rate-limit bypass for testing
npm run load-test:server
```

In a **second terminal**:

```bash
# 3. Run load test
npm run load-test-students
```

## Credentials

- All students: password `Student123!`
- Emails: `student1.test@skillforge-test.com` … `student50.test@skillforge-test.com`
- Saved to `scripts/student-credentials.json`

## Use Cases Simulated

Per student (after login):

- Recommendations (next lesson, projects)
- Curriculum / skill paths
- Post lesson progress
- Practice sets & questions (track-specific)
- Save practice attempt
- Coding problems list & detail
- System design problems
- Flashcards
- Progress
- Projects list
- Practice history (weak areas)

## Rate Limiting

The auth limiter allows 50 requests per 15 min. For load testing, use `npm run load-test:server` which disables the limit. **Do not use in production.**
