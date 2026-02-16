# Day 2: Cloud - Azure

## Lesson: Azure Fundamentals

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Use Azure services: App Service, Blob Storage, Azure Functions, and Resource Groups.

---

**Key points:**
- Create and deploy to App Service
- Store data in Blob Storage
- Build serverless with Azure Functions
- Organize with Resource Groups
- Use Azure CLI (az) for automation

---

**Summary:**  
App Service for web apps, Blob for storage, Functions for serverless. Resource groups organize resources.

---

**Pitfalls to avoid:**
- No resource tags for cost allocation
- Over-provisioned instances
- Default networking exposure

---

**Code example:**
```bash
az webapp create --name myapp --resource-group myrg --plan myplan
az storage blob upload -f file.txt -c mycontainer -n file.txt
```

---

**Exercise:**  
Deploy a web app to Azure App Service. Store files in Blob Storage. Use the az CLI.

---

**Resources (optional):**
- https://docs.microsoft.com/azure
- https://learn.microsoft.com/azure/
