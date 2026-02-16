# Day 6: DevOps - Monitoring & Observability (Prometheus/Grafana)

## Lesson: Metrics and Dashboards

**Duration:** 50 min  
**Difficulty:** intermediate

---

**Description:**  
Monitor applications with Prometheus and visualize in Grafana. Export metrics, alert, and build dashboards.

---

**Key points:**
- Export metrics in Prometheus format
- Configure Prometheus scrape targets
- Write PromQL queries
- Create Grafana dashboards
- Set up alerts (Alertmanager, Grafana alerts)

---

**Summary:**  
Prometheus scrapes metrics; Grafana visualizes. RED (rate, errors, duration) and USE (utilization, saturation, errors) for good dashboards.

---

**Pitfalls to avoid:**
- Too many metrics—focus on key signals
- Missing alert thresholds or runbooks
- Not labeling metrics for filtering

---

**Code example:**
```yaml
# prometheus.yml
scrape_configs:
  - job_name: 'myapp'
    static_configs:
      - targets: ['localhost:9090']
```

---

**Exercise:**  
Add Prometheus client to an app, expose a counter metric. Scrape with Prometheus and create a Grafana dashboard.

---

**Resources (optional):**
- https://prometheus.io/docs/
- https://grafana.com/docs/
