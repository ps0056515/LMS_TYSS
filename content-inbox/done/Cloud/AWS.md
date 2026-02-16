# Day 1: Cloud - AWS

## Lesson: AWS Core Services

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Use AWS core services: EC2, S3, Lambda, RDS. Deploy and manage workloads.

---

**Key points:**
- Launch EC2 instances and configure security groups
- Store objects in S3 (buckets, policies)
- Build serverless functions with Lambda
- Use RDS for managed databases
- Use AWS CLI for automation

---

**Summary:**  
EC2 = VMs, S3 = object storage, Lambda = serverless, RDS = managed DB. IAM for access control.

---

**Pitfalls to avoid:**
- Public S3 buckets by default
- No IAM least privilege
- Forgetting to choose the right region

---

**Code example:**
```bash
aws s3 cp file.txt s3://my-bucket/
aws lambda invoke --function-name myFunc out.json
```

---

**Exercise:**  
Deploy an app to EC2 or Lambda. Store static assets in S3. Use IAM roles for access.

---

**Resources (optional):**
- https://docs.aws.amazon.com/
- https://aws.amazon.com/getting-started/
