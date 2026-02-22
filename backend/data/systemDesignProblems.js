/**
 * System design problems for senior interview prep.
 * Format: requirements, scale, components, trade-offs, hints.
 */
module.exports = [
  {
    id: 'sd1',
    title: 'Design a URL Shortener',
    difficulty: 'intermediate',
    description: 'Design a service like bit.ly that shortens long URLs and redirects to the original.',
    requirements: [
      'Shorten a long URL to a 6–8 character short code',
      'Redirect short URL to original',
      'Support 100M URLs/month',
      'URLs can expire (optional)',
    ],
    scale: '100M URLs/month, 10:1 read:write ratio',
    components: [
      'API service (REST)',
      'Hash function (base62, or counter + base62)',
      'Database (SQL for mappings, or key-value)',
      'Cache (Redis) for hot URLs',
      'Load balancer',
    ],
    tradeOffs: [
      'Hash collision: use unique constraint + retry, or distributed counter',
      'Cache invalidation: TTL or write-through',
      'Database: SQL vs NoSQL for scale',
    ],
    hints: [
      'Start with: API → generate short code → store mapping → redirect lookup',
      'Short code: 62^6 ≈ 56B combinations; use base62 encode of auto-increment or hash',
      'Cache redirects (read-heavy).',
    ],
  },
  {
    id: 'sd2',
    title: 'Design a Rate Limiter',
    difficulty: 'intermediate',
    description: 'Design a rate limiter that caps requests per user/IP (e.g. 100 req/min).',
    requirements: [
      'Limit N requests per user per time window',
      'Return 429 when exceeded',
      'Distributed (multiple servers)',
    ],
    scale: '10K users, 1M req/min total',
    components: [
      'Sliding window or fixed window counter',
      'Redis (atomic INCR + EXPIRE)',
      'Token bucket (optional)',
    ],
    tradeOffs: [
      'Fixed window: burst at boundary; sliding window more accurate but more storage',
      'Redis vs in-memory: in-memory faster but not shared across instances',
    ],
    hints: [
      'Fixed window: key=user:window_start, INCR, EXPIRE at window end',
      'Sliding window: sorted set in Redis, remove old entries, count in window',
    ],
  },
  {
    id: 'sd3',
    title: 'Design a Chat System',
    difficulty: 'advanced',
    description: 'Design a real-time chat (1:1 and group) like Slack or WhatsApp.',
    requirements: [
      '1:1 and group messaging',
      'Real-time delivery',
      'Message history',
      'Online status',
    ],
    scale: '10M users, 1B messages/day',
    components: [
      'WebSocket or long polling for real-time',
      'Message queue (Kafka, SQS) for async delivery',
      'Database (messages, participants)',
      'Cache (recent messages, presence)',
      'Notification service (push)',
    ],
    tradeOffs: [
      'WebSocket vs polling: WebSocket lower latency, more connections',
      'Message storage: hot vs cold (recent in cache, old in object storage)',
    ],
    hints: [
      'Separate channels per chat; fan-out to group members',
      'Presence: heartbeat + Redis with TTL',
      'Offline: store and push when online',
    ],
  },
  {
    id: 'sd4',
    title: 'Design a News Feed',
    difficulty: 'advanced',
    description: 'Design a feed like Twitter/Facebook—recent posts from followed users.',
    requirements: [
      'Post creation',
      'Feed: recent posts from followed users',
      'Real-time or near-real-time',
    ],
    scale: '500M users, 10K posts/sec',
    components: [
      'Fan-out: push (write) vs pull (read)',
      'Hybrid: push for popular users, pull for inactive',
      'Timeline service, post service, follow graph',
    ],
    tradeOffs: [
      'Push: fast read, slow write (many followers)',
      'Pull: slow read, fast write',
      'Hybrid balances both',
    ],
    hints: [
      'Push model: on post, write to feeds of all followers (async)',
      'For celebrities: don\'t push to millions; merge pull at read time',
    ],
  },
  {
    id: 'sd5',
    title: 'Design a Distributed Cache',
    difficulty: 'advanced',
    description: 'Design a cache layer (like Redis) with replication and eviction.',
    requirements: [
      'Get/Set with TTL',
      'Eviction (LRU) when full',
      'Replication for HA',
    ],
    scale: '1M QPS, 100GB data',
    components: [
      'Hash ring for sharding',
      'LRU eviction',
      'Leader-follower replication',
    ],
    tradeOffs: [
      'Consistency vs availability',
      'Eviction policy: LRU vs LFU',
    ],
    hints: [
      'Shard by key hash; consistent hashing for rebalancing',
      'LRU: doubly linked list + hash map',
    ],
  },
];
