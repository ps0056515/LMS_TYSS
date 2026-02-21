/**
 * Cluster mode for production scalability.
 * Spawns one worker per CPU core to handle more concurrent connections.
 * Usage: npm run start:cluster
 */
const cluster = require('cluster');
const os = require('os');

const numCPUs = Math.max(1, os.cpus().length - 1); // Leave one core for system

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running. Spawning ${numCPUs} workers.`);
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died (${code || signal}). Restarting.`);
    cluster.fork();
  });
} else {
  require('./server.js');
}
