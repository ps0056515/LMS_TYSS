# Day 5: DevOps - Infrastructure as Code (Terraform)

## Lesson: Terraform for Cloud Provisioning

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Define cloud infrastructure as code with Terraform. Provision AWS, Azure, or GCP resources.

---

**Key points:**
- Write Terraform config (resources, variables, outputs)
- Run terraform init, plan, apply
- Use state and remote backends
- Organize with modules
- Understand providers (AWS, Azure, GCP)

---

**Summary:**  
Terraform is cloud-agnostic IaC. Declarative; terraform applies changes to match config.

---

**Pitfalls to avoid:**
- Storing state locally in team environments
- Not using variables—hardcoded values
- Drift from manual changes—use tf only

---

**Code example:**
```hcl
resource "aws_s3_bucket" "app" {
  bucket = var.bucket_name
}
resource "aws_instance" "web" {
  ami           = var.ami
  instance_type = "t3.micro"
}
```

---

**Exercise:**  
Create Terraform config for an S3 bucket and an EC2 instance. Run plan and apply. Destroy afterward.

---

**Resources (optional):**
- https://www.terraform.io/docs
- https://registry.terraform.io/
