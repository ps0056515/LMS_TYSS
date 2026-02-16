# Day 4: Cloud - Cloud Security & IAM

## Lesson: IAM and Security Best Practices

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Secure cloud workloads: IAM roles, policies, least privilege, and secrets management.

---

**Key points:**
- Understand roles, policies, and service accounts
- Apply least privilege principle
- Use Secrets Manager or Vault
- Avoid root/long-lived keys
- Enable MFA and audit logging

---

**Summary:**  
IAM controls who can do what. Least privilege, no root for daily use, secrets in vaults.

---

**Pitfalls to avoid:**
- Wildcard permissions
- Shared credentials
- PII in logs

---

**Code example:**
```json
{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::my-bucket/*"
}
```

---

**Exercise:**  
Create an IAM policy for S3 read-only access. Set up a secret in Secrets Manager.

---

**Resources (optional):**
- https://docs.aws.amazon.com/IAM/
- https://www.vaultproject.io/
