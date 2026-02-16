# Day 5: Cloud - Cost Optimization (FinOps Basics)

## Lesson: Cloud Cost Management

**Duration:** 45 min  
**Difficulty:** intermediate

---

**Description:**  
Manage cloud costs: Cost Explorer, reserved/spot instances, tagging, and budget alerts.

---

**Key points:**
- Use Cost Explorer for analysis
- Save with Reserved and Spot instances
- Tag resources for cost allocation
- Set budget alerts
- Right-size instances

---

**Summary:**  
FinOps: cost visibility, optimization, and accountability. Tag everything, set budgets, review regularly.

---

**Pitfalls to avoid:**
- No tags—can't attribute costs
- Idle resources left running
- No budget alerts

---

**Code example:**
```bash
aws ec2 create-tags --resources i-123 --tags Key=Project,Value=MyApp
```

---

**Exercise:**  
Analyze costs in Cost Explorer. Create a budget alert. Tag 5 resources with Project and Environment.

---

**Resources (optional):**
- https://aws.amazon.com/aws-cost-management/
- https://www.finops.org/
