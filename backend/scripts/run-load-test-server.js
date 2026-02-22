#!/usr/bin/env node
/**
 * Start server with rate-limit bypass for load testing.
 * Usage: node scripts/run-load-test-server.js
 */
process.env.SKIP_RATE_LIMIT = '1';
require('../server');
