/**
 * AWS Cloud Practitioner — Cloud concepts, services, security, billing.
 * Aligned with AWS Certified Cloud Practitioner exam domains.
 */
const awsCloudPractitionerCurriculum = [
  {
    day: 501,
    week: 1,
    title: 'Cloud Concepts',
    skillPath: 'AWS Cloud Practitioner',
    technology: 'AWS - Cloud',
    moduleOverview: 'Understand cloud computing, benefits, and deployment models.',
    lessons: [
      {
        id: '501-1',
        title: 'What is Cloud Computing?',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your startup is growing and you need to deploy your app. Buying servers would cost thousands upfront and take weeks. You want to launch quickly and pay only for what you use. Cloud computing is the answer.',
        description: 'Define cloud and its benefits',
        descriptionLong: 'Cloud computing is on-demand delivery of compute, storage, databases, and applications over the internet. Pay as you go, scale elastically, deploy globally.',
        summary: 'Cloud = on-demand IT resources over the internet. Benefits: pay-as-you-go, elasticity, global deployment.',
        exercise: 'List 5 benefits of cloud vs on-premises. Compare CapEx vs OpEx.',
        keyPoints: [
          'On-demand self-service',
          'Broad network access',
          'Resource pooling',
          'Rapid elasticity',
          'Measured service'
        ],
        codeExample: `# Conceptual: AWS CLI to launch EC2
aws ec2 run-instances --image-id ami-xxx --instance-type t2.micro
# Pay only for usage; scale up/down as needed`,
        resources: [
          { title: 'AWS Cloud Essentials', url: 'https://aws.amazon.com/compare/the-benefits-of-cloud-computing/' }
        ],
        quiz: [
          { q: 'Pay-as-you-go means?', options: ['Fixed monthly fee', 'Pay only for what you use', 'Free forever', 'One-time purchase'], correct: 1 },
          { q: 'Elasticity allows?', options: ['Manual scaling only', 'Auto scale based on demand', 'No scaling', 'Static resources'], correct: 1 }
        ]
      },
      {
        id: '501-2',
        title: 'Cloud Deployment Models',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your company has sensitive data that must stay on-premises, but you also want to use AWS for burst capacity and new apps. You need to understand hybrid cloud—when and why to mix public and private.',
        description: 'Public, private, hybrid, multi-cloud',
        descriptionLong: 'Public cloud (AWS, Azure, GCP): shared infrastructure. Private: your own data center. Hybrid: mix. Multi-cloud: use multiple providers.',
        summary: 'Public = shared infra; Private = own; Hybrid = both; Multi-cloud = multiple providers.',
        exercise: 'Match scenarios to deployment models. When would you use hybrid?',
        keyPoints: [
          'Public cloud: AWS, Azure, GCP',
          'Private cloud: on-prem or dedicated',
          'Hybrid: mix of public and private',
          'Multi-cloud: avoid vendor lock-in'
        ],
        resources: [
          { title: 'Deployment Models', url: 'https://aws.amazon.com/what-is-cloud-computing/' }
        ],
        quiz: [
          { q: 'AWS is a?', options: ['Private cloud', 'Public cloud', 'On-prem only', 'Hybrid only'], correct: 1 },
          { q: 'Hybrid cloud typically?', options: ['No on-prem', 'Connects public and private', 'Single provider', 'No internet'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 502,
    week: 1,
    title: 'AWS Global Infrastructure',
    skillPath: 'AWS Cloud Practitioner',
    technology: 'AWS - Infrastructure',
    moduleOverview: 'Regions, Availability Zones, and edge locations.',
    lessons: [
      {
        id: '502-1',
        title: 'Regions & Availability Zones',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re deploying a customer-facing app. Users in Europe complain about slow load times. You need to choose the right region and understand how Availability Zones keep your app running if one data center fails.',
        description: 'Geographic distribution and high availability',
        descriptionLong: 'AWS Regions are geographic areas (e.g., us-east-1). Each region has multiple Availability Zones (AZs)—separate data centers for fault tolerance.',
        summary: 'Regions = geographic; AZs = isolated data centers within a region. Use multiple AZs for HA.',
        exercise: 'Choose a region for a US-based app. Explain why you would use 2+ AZs.',
        keyPoints: [
          'Region: e.g., us-east-1, eu-west-1',
          'AZ: isolated data center within region',
          'Multi-AZ for high availability',
          'Data residency and latency'
        ],
        resources: [
          { title: 'AWS Global Infrastructure', url: 'https://aws.amazon.com/about-aws/global-infrastructure/' }
        ],
        quiz: [
          { q: 'An Availability Zone is?', options: ['A continent', 'A data center', 'A country', 'A city'], correct: 1 },
          { q: 'Multi-AZ helps with?', options: ['Cost', 'High availability', 'Simplicity', 'Single point of failure'], correct: 1 }
        ]
      },
      {
        id: '502-2',
        title: 'Edge Locations & CloudFront',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your video streaming app is slow for users in Asia. Your servers are in us-east-1. You need to cache content closer to users worldwide—CloudFront and edge locations solve this.',
        description: 'CDN and edge caching',
        descriptionLong: 'Edge locations cache content closer to users for lower latency. CloudFront is AWS CDN. Used for static assets, video, API acceleration.',
        summary: 'Edge locations cache content globally. CloudFront = CDN. Reduces latency.',
        exercise: 'Explain when to use CloudFront vs serving from a single region.',
        keyPoints: [
          'Edge locations worldwide',
          'CloudFront: CDN service',
          'Cache static content, reduce latency',
          'DDoS protection via Shield'
        ],
        resources: [
          { title: 'Amazon CloudFront', url: 'https://aws.amazon.com/cloudfront/' }
        ],
        quiz: [
          { q: 'CloudFront is used for?', options: ['Database', 'CDN / content delivery', 'Compute only', 'Backup'], correct: 1 },
          { q: 'Edge locations improve?', options: ['Cost only', 'Latency for global users', 'Storage', 'Security'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 503,
    week: 2,
    title: 'Core AWS Services',
    skillPath: 'AWS Cloud Practitioner',
    technology: 'AWS - Services',
    moduleOverview: 'EC2, S3, RDS, Lambda—the essentials.',
    lessons: [
      {
        id: '503-1',
        title: 'EC2 — Compute',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You need to run a web server for your application. Instead of buying physical hardware, you spin up a virtual server in minutes. EC2 lets you choose the right size, OS, and scale as traffic grows.',
        description: 'Virtual servers in the cloud',
        descriptionLong: 'EC2 provides virtual servers. Choose instance type, AMI, storage. Scale with Auto Scaling. Pay per hour or use reserved instances.',
        summary: 'EC2 = virtual servers. Instance types, AMIs, Auto Scaling. Pay per use or reserved.',
        exercise: 'Describe when to use EC2 vs Lambda. Create an EC2 instance (or use free tier).',
        keyPoints: [
          'EC2 = virtual machines',
          'Instance types: t2.micro (free tier), etc.',
          'AMI = Amazon Machine Image',
          'Auto Scaling for elasticity'
        ],
        resources: [
          { title: 'Amazon EC2', url: 'https://aws.amazon.com/ec2/' }
        ],
        quiz: [
          { q: 'EC2 provides?', options: ['Object storage', 'Virtual servers', 'CDN', 'Database'], correct: 1 },
          { q: 'AMI is?', options: ['A region', 'A template for an instance', 'A service', 'A zone'], correct: 1 }
        ]
      },
      {
        id: '503-2',
        title: 'S3 — Object Storage',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your app needs to store user uploads, backups, and static assets. You need unlimited storage that scales automatically and survives hardware failures. S3 provides durable, cost-effective object storage.',
        description: 'Scalable object storage',
        descriptionLong: 'S3 stores objects (files) in buckets. 99.999999999% durability. Storage classes: Standard, IA, Glacier. Use for backup, static websites, data lakes.',
        summary: 'S3 = object storage, buckets, 11 9s durability. Storage classes for cost optimization.',
        exercise: 'Create an S3 bucket. Upload a file. Enable versioning.',
        keyPoints: [
          'Buckets and objects',
          'Storage classes: Standard, IA, Glacier',
          'Versioning and lifecycle',
          'Static website hosting'
        ],
        resources: [
          { title: 'Amazon S3', url: 'https://aws.amazon.com/s3/' }
        ],
        quiz: [
          { q: 'S3 stores?', options: ['Block storage', 'Objects / files', 'Relational data', 'Compute'], correct: 1 },
          { q: 'Glacier is for?', options: ['Frequent access', 'Archive / cold storage', 'Real-time', 'CDN'], correct: 1 }
        ]
      },
      {
        id: '503-3',
        title: 'RDS & DynamoDB',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your app needs a database. You could install MySQL on EC2 and manage backups yourself—or use RDS for managed relational or DynamoDB for high-throughput NoSQL. Both handle scaling and maintenance.',
        description: 'Managed databases',
        descriptionLong: 'RDS = managed relational (MySQL, PostgreSQL, etc.). DynamoDB = NoSQL key-value. Both fully managed: backups, patching, scaling.',
        summary: 'RDS = relational; DynamoDB = NoSQL. Both managed: backups, scaling.',
        exercise: 'Compare RDS vs DynamoDB. When would you choose each?',
        keyPoints: [
          'RDS: MySQL, PostgreSQL, etc.',
          'DynamoDB: NoSQL, serverless',
          'Multi-AZ for HA',
          'Automated backups'
        ],
        resources: [
          { title: 'Amazon RDS', url: 'https://aws.amazon.com/rds/' },
          { title: 'Amazon DynamoDB', url: 'https://aws.amazon.com/dynamodb/' }
        ],
        quiz: [
          { q: 'RDS is for?', options: ['Object storage', 'Relational databases', 'CDN', 'Compute'], correct: 1 },
          { q: 'DynamoDB is?', options: ['SQL only', 'NoSQL key-value', 'Block storage', 'File system'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 504,
    week: 2,
    title: 'Security & Billing',
    skillPath: 'AWS Cloud Practitioner',
    technology: 'AWS - Security',
    moduleOverview: 'IAM, shared responsibility, and cost management.',
    lessons: [
      {
        id: '504-1',
        title: 'IAM — Identity & Access',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your team is growing. You need developers to deploy to AWS without giving them root access. IAM lets you create users, assign permissions, and enforce least privilege—no shared passwords.',
        description: 'Users, roles, policies',
        descriptionLong: 'IAM controls who can access what. Users, groups, roles. Policies (JSON) define permissions. Root account: avoid daily use. MFA recommended.',
        summary: 'IAM: users, groups, roles, policies. Principle of least privilege. MFA.',
        exercise: 'Create an IAM user. Attach a read-only policy. Enable MFA.',
        keyPoints: [
          'Users, groups, roles',
          'Policies: Allow/Deny',
          'Least privilege',
          'MFA for root and users'
        ],
        resources: [
          { title: 'IAM', url: 'https://aws.amazon.com/iam/' }
        ],
        quiz: [
          { q: 'IAM controls?', options: ['Regions', 'Identity and access', 'Pricing', 'Storage'], correct: 1 },
          { q: 'Least privilege means?', options: ['No access', 'Only needed permissions', 'Full admin', 'Read-only only'], correct: 1 }
        ]
      },
      {
        id: '504-2',
        title: 'Shared Responsibility Model',
        duration: '15 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'A security audit asks: who patches the database—you or AWS? Who secures your S3 bucket configuration? The shared responsibility model clarifies exactly what AWS handles vs what you must do.',
        description: 'AWS vs customer responsibilities',
        descriptionLong: 'AWS: security OF the cloud (infra, hardware, regions). Customer: security IN the cloud (data, config, IAM, app security).',
        summary: 'AWS = infra security; Customer = data, config, app. Shared responsibility.',
        exercise: 'List 3 things AWS is responsible for and 3 things you are.',
        keyPoints: [
          'AWS: infra, physical security',
          'Customer: data, IAM, patching EC2',
          'Varies by service (managed vs unmanaged)'
        ],
        resources: [
          { title: 'Shared Responsibility', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' }
        ],
        quiz: [
          { q: 'Who patches RDS?', options: ['Customer only', 'AWS', 'Neither', 'Third party'], correct: 1 },
          { q: 'Customer responsibility includes?', options: ['Physical data centers', 'IAM policies', 'AZ design', 'Network hardware'], correct: 1 }
        ]
      },
      {
        id: '504-3',
        title: 'Billing & Cost Optimization',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Your AWS bill spiked last month. You need to understand what\'s costing money, set budgets and alarms, and explore reserved instances or Savings Plans to cut costs without sacrificing performance.',
        description: 'Pricing model and cost tools',
        descriptionLong: 'Pay per use. Cost Explorer, Budgets, Trusted Advisor. Reserved instances and Savings Plans for savings. Free tier for 12 months.',
        summary: 'Pay per use. Cost Explorer, Budgets. Reserved = savings. Free tier available.',
        exercise: 'Set up a billing alarm. Review Cost Explorer for your account.',
        keyPoints: [
          'Pay per use',
          'Cost Explorer, Budgets',
          'Reserved instances, Savings Plans',
          'Free tier (12 months)'
        ],
        resources: [
          { title: 'AWS Free Tier', url: 'https://aws.amazon.com/free/' },
          { title: 'AWS Pricing', url: 'https://aws.amazon.com/pricing/' }
        ],
        quiz: [
          { q: 'Reserved instances help with?', options: ['Latency', 'Cost savings', 'Security', 'Scaling'], correct: 1 },
          { q: 'Free tier lasts?', options: ['Forever', '12 months', '1 month', '30 days'], correct: 1 }
        ]
      }
    ]
  }
];

module.exports = { awsCloudPractitionerCurriculum };
