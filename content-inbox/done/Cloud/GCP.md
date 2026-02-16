# Day 3: Cloud - GCP

## Lesson: Google Cloud Basics

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Use GCP services: Compute Engine, Cloud Run, Cloud Storage, BigQuery.

---

**Key points:**
- Use Compute Engine for VMs
- Deploy containers with Cloud Run
- Store objects in Cloud Storage (GCS)
- Query data with BigQuery
- Use gcloud CLI

---

**Summary:**  
Compute Engine = VMs, Cloud Run = serverless containers, GCS = storage, BigQuery = analytics.

---

**Pitfalls to avoid:**
- Leaving unused VMs running
- No budget alerts
- Default project confusion

---

**Code example:**
```bash
gcloud run deploy myapp --source .
gcloud storage cp file.txt gs://my-bucket/
```

---

**Exercise:**  
Deploy a containerized app to Cloud Run. Upload and retrieve a file from GCS.

---

**Resources (optional):**
- https://cloud.google.com/docs
- https://cloud.google.com/docs/get-started
