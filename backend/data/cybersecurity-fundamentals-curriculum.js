/**
 * Cybersecurity Fundamentals — Threats, CIA triad, OWASP, secure coding.
 * Inspired by Cisco NetAcad + IBM SkillsBuild.
 */
const cybersecurityFundamentalsCurriculum = [
  {
    day: 601,
    week: 1,
    title: 'Cybersecurity Basics',
    skillPath: 'Cybersecurity Fundamentals',
    technology: 'Cybersecurity',
    moduleOverview: 'Core concepts: threats, attacks, and the CIA triad.',
    lessons: [
      {
        id: '601-1',
        title: 'CIA Triad & Security Goals',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'You\'re deploying a payment app. What could go wrong? Data leaks (confidentiality), tampered transactions (integrity), or downtime during peak (availability). The CIA triad frames every security decision.',
        description: 'Confidentiality, Integrity, Availability',
        descriptionLong: 'Confidentiality: data not disclosed to unauthorized parties. Integrity: data not altered. Availability: systems accessible when needed.',
        summary: 'CIA: Confidentiality, Integrity, Availability. Foundation of security design.',
        exercise: 'For a banking app, give one example of each CIA principle.',
        keyPoints: [
          'Confidentiality: encryption, access control',
          'Integrity: hashing, checksums',
          'Availability: redundancy, DDoS protection'
        ],
        resources: [
          { title: 'CIA Triad', url: 'https://www.fortinet.com/resources/cyberglossary/cia-triad' }
        ],
        quiz: [
          { q: 'Encryption primarily supports?', options: ['Availability', 'Confidentiality', 'Integrity', 'Speed'], correct: 1 },
          { q: 'DDoS attacks threaten?', options: ['Confidentiality', 'Integrity', 'Availability', 'Encryption'], correct: 2 }
        ]
      },
      {
        id: '601-2',
        title: 'Threats & Attack Types',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'A user reports their account was compromised. Was it malware? A phishing email? Social engineering? You need to recognize attack types to investigate incidents and build defenses.',
        description: 'Malware, phishing, social engineering',
        descriptionLong: 'Malware: viruses, ransomware, trojans. Phishing: trick users via email. Social engineering: manipulate people. Man-in-the-middle: intercept traffic.',
        summary: 'Malware, phishing, social engineering, MITM. Defense: awareness, updates, least privilege.',
        exercise: 'Identify phishing red flags in a sample email. Draft a security awareness tip.',
        keyPoints: [
          'Malware: viruses, ransomware',
          'Phishing: deceptive emails',
          'Social engineering: human manipulation',
          'MITM: intercept unencrypted traffic'
        ],
        resources: [
          { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' }
        ],
        quiz: [
          { q: 'Ransomware does?', options: ['Encrypts data, demands payment', 'Steals passwords', 'Blocks email', 'Speeds up PC'], correct: 0 },
          { q: 'Phishing targets?', options: ['Hardware', 'Humans (users)', 'Networks only', 'Databases'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 602,
    week: 1,
    title: 'Cryptography Basics',
    skillPath: 'Cybersecurity Fundamentals',
    technology: 'Cybersecurity',
    moduleOverview: 'Encryption, hashing, and secure communication.',
    lessons: [
      {
        id: '602-1',
        title: 'Encryption & Hashing',
        duration: '25 min',
        type: 'tutorial',
        difficulty: 'beginner',
        scenario: 'Passwords must never be stored in plain text. You need hashing for integrity checks and encryption for protecting data in transit. Understanding symmetric vs asymmetric helps you choose the right tool.',
        description: 'Symmetric, asymmetric, and hashes',
        descriptionLong: 'Symmetric: same key (AES). Asymmetric: public/private (RSA). Hashing: one-way (SHA-256). Use HTTPS (TLS) for transport.',
        summary: 'Symmetric vs asymmetric. Hashing for integrity. TLS for transport security.',
        exercise: 'Explain when to use symmetric vs asymmetric. Hash a string with SHA-256.',
        keyPoints: [
          'Symmetric: AES, same key',
          'Asymmetric: RSA, public/private',
          'Hashing: SHA-256, irreversible',
          'TLS for HTTPS'
        ],
        codeExample: `# Python: hashing (integrity check)
import hashlib
data = b"Hello"
h = hashlib.sha256(data).hexdigest()
# Same input → same hash. Tampering changes hash.`,
        resources: [
          { title: 'Cryptography', url: 'https://www.cloudflare.com/learning/ssl/what-is-encryption/' }
        ],
        quiz: [
          { q: 'Hashing is?', options: ['Reversible', 'One-way', 'Symmetric', 'Slow only'], correct: 1 },
          { q: 'HTTPS uses?', options: ['HTTP only', 'TLS for encryption', 'No encryption', 'SHA only'], correct: 1 }
        ]
      }
    ]
  },
  {
    day: 603,
    week: 2,
    title: 'Secure Coding & OWASP',
    skillPath: 'Cybersecurity Fundamentals',
    technology: 'Cybersecurity',
    moduleOverview: 'Web vulnerabilities and prevention.',
    lessons: [
      {
        id: '603-1',
        title: 'OWASP Top 10 Overview',
        duration: '30 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Critical web app vulnerabilities',
        descriptionLong: 'OWASP Top 10: Injection, Broken Auth, Sensitive Data Exposure, XSS, Broken Access Control, etc. Know them to prevent common attacks.',
        summary: 'Injection, XSS, broken auth, sensitive data. Parameterize queries, validate input, use HTTPS.',
        exercise: 'Pick 3 OWASP items. For each, write a secure coding rule.',
        keyPoints: [
          'Injection: use parameterized queries',
          'XSS: escape output, CSP',
          'Broken auth: strong passwords, MFA',
          'Sensitive data: encrypt at rest and in transit'
        ],
        codeExample: `// BAD: SQL injection
"SELECT * FROM users WHERE id = " + userInput

// GOOD: parameterized
"SELECT * FROM users WHERE id = ?", [userInput]`,
        resources: [
          { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' }
        ],
        quiz: [
          { q: 'SQL injection exploits?', options: ['Hardware', 'Unvalidated user input in queries', 'Encryption', 'Backups'], correct: 1 },
          { q: 'XSS injects?', options: ['Database', 'Scripts into web pages', 'Networks', 'OS'], correct: 1 }
        ]
      },
      {
        id: '603-2',
        title: 'Secure Development Practices',
        duration: '20 min',
        type: 'tutorial',
        difficulty: 'beginner',
        description: 'Input validation, least privilege, secrets',
        descriptionLong: 'Validate and sanitize all input. Never trust client. Store secrets in vaults (env vars, secrets manager). Principle of least privilege.',
        summary: 'Validate input. No secrets in code. Least privilege. Dependency updates.',
        exercise: 'Audit a sample app: find 2 insecure patterns. Suggest fixes.',
        keyPoints: [
          'Validate input server-side',
          'Never commit secrets',
          'Least privilege for DB, IAM',
          'Keep dependencies updated'
        ],
        resources: [
          { title: 'Secure Coding', url: 'https://www.sans.org/secure-coding/' }
        ],
        quiz: [
          { q: 'Secrets should be?', options: ['In source code', 'In env vars or vault', 'In comments', 'In config files'], correct: 1 },
          { q: 'Least privilege means?', options: ['Admin for all', 'Only needed permissions', 'No access', 'Public access'], correct: 1 }
        ]
      }
    ]
  }
];

module.exports = { cybersecurityFundamentalsCurriculum };
