/**
 * AWS cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'aws-core',
    title: 'AWS Core Services',
    topic: 'AWS',
    content: `# AWS Core Services

## EC2 (Elastic Compute Cloud)
- Virtual servers (instances)
- Types: t2.micro (free tier), t3, m5, c5
- EBS for block storage
- Security Groups (stateful firewall)
- Key pairs for SSH

## S3 (Simple Storage Service)
- Object storage: buckets, objects, keys
- Storage classes: Standard, IA, One Zone-IA, Glacier
- Versioning, lifecycle policies
- Event notifications (S3 → Lambda, SNS)

## RDS (Relational Database)
- Managed MySQL, PostgreSQL, Oracle, SQL Server
- Multi-AZ for HA
- Automated backups, read replicas

## DynamoDB (NoSQL)
- Serverless, key-value/document
- Partition key + optional sort key
- Read/write capacity: provisioned or on-demand
- GSIs for alternate access patterns
`
  },
  {
    id: 'aws-compute',
    title: 'AWS Compute (Lambda, ECS, Fargate)',
    topic: 'AWS',
    content: `# AWS Compute

## Lambda
- Serverless functions
- Triggers: API Gateway, S3, SQS, EventBridge, etc.
- Cold start vs warm
- Concurrency limits
- Max 15 min timeout

## ECS (Elastic Container Service)
- Run Docker containers
- Fargate: serverless, no EC2 to manage
- EC2: run on your cluster
- Task definition = container spec
- Service = desired count, load balancer

## ECR (Elastic Container Registry)
- Store Docker images
- Push/pull like Docker Hub

## Batch
- Run batch jobs at scale
- No servers to manage
`
  },
  {
    id: 'aws-networking',
    title: 'AWS Networking (VPC, ALB, CloudFront)',
    topic: 'AWS',
    content: `# AWS Networking

## VPC
- Isolated network
- Subnets: public (with IGW) vs private
- Route tables
- NACLs (stateless) vs Security Groups (stateful)

## Load Balancers
| Type | Layer | Use |
|------|-------|-----|
| ALB | 7 | HTTP/HTTPS, path routing |
| NLB | 4 | TCP/UDP, low latency |
| GLB | 3 | Gateway load balancer |

## CloudFront (CDN)
- Edge locations
- Cache at edge
- Origin: S3, ALB, custom
- Signed URLs/cookies for private content

## Route 53
- DNS
- Health checks
- Routing: simple, weighted, latency, failover
`
  },
  {
    id: 'aws-iam-regions',
    title: 'IAM & Regions',
    topic: 'AWS',
    content: `# IAM & Regions

## IAM
- Users, groups, roles
- Policies: JSON, Allow/Deny
- Principle of least privilege
- Root user: avoid for daily use

## Regions & AZs
- Region: e.g. us-east-1, ap-south-1 (Mumbai)
- AZ: isolated data center within region
- Multi-AZ for HA
- Cross-region replication (S3, RDS)

## Shared Responsibility
- AWS: infra, hardware, patching (managed services)
- You: OS (EC2), data, app, config, IAM

## Well-Architected Pillars
- Operational Excellence
- Security
- Reliability
- Performance Efficiency
- Cost Optimization
- Sustainability
`
  },
  {
    id: 'aws-serverless',
    title: 'API Gateway & Serverless',
    topic: 'AWS',
    content: `# API Gateway & Serverless

## API Gateway
- REST APIs, WebSocket
- Auth: IAM, Cognito, API key, custom
- Throttling, caching
- Integrations: Lambda, HTTP, AWS services

## Lambda + API Gateway
- Serverless REST API
- CORS configuration
- Request/response mapping

## SQS (Simple Queue Service)
- Message queue
- Standard vs FIFO
- Visibility timeout
- Dead-letter queue (DLQ)

## SNS (Simple Notification Service)
- Pub/sub
- Topics, subscribers (email, SMS, HTTP, SQS)
`
  },
  {
    id: 'aws-monitoring',
    title: 'CloudWatch & Monitoring',
    topic: 'AWS',
    content: `# CloudWatch & Monitoring

## Metrics
- Built-in: EC2 CPU, S3 requests, Lambda invocations
- Custom metrics
- Alarms: threshold, action (SNS, Auto Scaling)

## Logs
- Log groups, streams
- Retention
- Metric filters, subscriptions

## X-Ray
- Distributed tracing
- Request flow, latency

## Cost Explorer
- Cost by service, region, time
- Forecasts
`
  }
];
