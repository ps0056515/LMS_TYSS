/**
 * Security cheat sheets — CIA, OWASP, crypto, etc.
 */
export default [
  {
    id: 'security-cia-owasp',
    title: 'CIA Triad & OWASP Top 10',
    topic: 'Security',
    content: `# Security Basics

## CIA Triad
- **Confidentiality**: Encryption, access control, data classification
- **Integrity**: Hashing, checksums, digital signatures
- **Availability**: Redundancy, DDoS mitigation, backups

## OWASP Top 10 (2021)
1. **A01 Broken Access Control** — Check auth on every request
2. **A02 Cryptographic Failures** — Use strong algos, secure key mgmt
3. **A03 Injection** — Parameterized queries, input validation
4. **A04 Insecure Design** — Threat modeling, secure by default
5. **A05 Security Misconfiguration** — Harden configs, disable debug
6. **A06 Vulnerable Components** — Patch dependencies
7. **A07 Auth Failures** — MFA, secure session, rate limit
8. **A08 Software/Data Integrity** — Verify supply chain
9. **A09 Logging/Monitoring** — Log auth, errors, tampering
10. **A10 SSRF** — Validate URLs, block internal IPs
`
  },
  {
    id: 'security-injection-xss',
    title: 'Injection & XSS',
    topic: 'Security',
    content: `# Injection & XSS

## SQL Injection
- **Prevent**: Parameterized queries, ORM
- **Never**: Concatenate user input into SQL
\`\`\`java
// BAD
"SELECT * FROM users WHERE id = " + id
// GOOD
PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE id = ?");
ps.setInt(1, id);
\`\`\`

## XSS (Cross-Site Scripting)
- **Stored**: Malicious script in DB, rendered to others
- **Reflected**: Script in URL/input, reflected in response
- **Prevent**: Escape output (React does by default), CSP, HttpOnly cookies

## Command Injection
- **Prevent**: Avoid exec with user input; use allowlists
`
  },
  {
    id: 'security-auth',
    title: 'Authentication & Authorization',
    topic: 'Security',
    content: `# Auth & Authorization

## Password Storage
- Use bcrypt, Argon2, or scrypt
- Salt per user, high cost factor
- Never store plaintext

## JWT Best Practices
- Short expiry, refresh tokens
- Validate signature, expiry, issuer
- Don't store sensitive data in payload

## RBAC (Role-Based Access)
- User → Role → Permission
- Least privilege
- Audit role changes

## MFA
- TOTP (Authenticator app)
- Backup codes
- SMS less secure (SIM swap)
`
  },
  {
    id: 'security-https-crypto',
    title: 'HTTPS & Cryptography',
    topic: 'Security',
    content: `# HTTPS & Cryptography

## HTTPS
- TLS 1.2+ (disable SSL, TLS 1.0/1.1)
- HSTS header
- Valid cert (Let's Encrypt)

## Symmetric (AES)
- Same key encrypt/decrypt
- AES-256-GCM for data at rest

## Asymmetric (RSA, EC)
- Public/private key pair
- Sign (private), verify (public)
- Key exchange (ECDH)

## Hashing
- SHA-256 for non-secret (checksums)
- bcrypt/Argon2 for passwords
- HMAC for message integrity with secret
`
  }
];
