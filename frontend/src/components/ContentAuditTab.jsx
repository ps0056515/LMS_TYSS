import React, { useEffect, useState } from 'react';

const FIELD_PRIORITY = {
  codeExample: 'P1',
  keyPoints: 'P1',
  summary: 'P1',
  exercise: 'P1',
  quiz: 'P1',
  'exerciseDetail.starterCode': 'P2',
  'exerciseDetail.solutionCode': 'P2',
  exerciseDetail: 'P2',
  resources: 'P3',
  noResources: 'P4',
  noQuiz: 'P3',
  noExercise: 'P1'
};

function groupByTech(items) {
  const byTech = {};
  (items || []).forEach((it) => {
    const t = it.skillPath || 'Unknown';
    if (!byTech[t]) byTech[t] = [];
    byTech[t].push(it);
  });
  return byTech;
}

function PriorityBadge({ field }) {
  const p = FIELD_PRIORITY[field];
  if (!p) return null;
  const color = p === 'P1' ? '#dc2626' : p === 'P2' ? '#ea580c' : p === 'P3' ? '#ca8a04' : '#2563eb';
  return <span className="audit-priority-badge" style={{ background: color }}>{p}</span>;
}

function ContentAuditTab({ auditReport, onLoad, loading }) {
  const [previewTech, setPreviewTech] = useState(null);

  useEffect(() => {
    if (!auditReport && onLoad) onLoad();
  }, [auditReport, onLoad]);

  if (loading && !auditReport) {
    return <div className="admin-loading">Loading content audit…</div>;
  }

  if (!auditReport) {
    return (
      <section className="admin-section">
        <h2>Content Audit</h2>
        <button onClick={onLoad} className="admin-export-btn">Load Audit Report</button>
      </section>
    );
  }

  const skillPaths = Object.entries(auditReport.bySkillPath || {});
  const missingByField = auditReport.missingRequiredByField || {};
  const recByField = auditReport.missingRecommendedByField || {};
  const missingDetail = auditReport.missingRequiredDetail || {};
  const recDetail = auditReport.missingRecommendedDetail || {};
  const techPreview = auditReport.techPreview || {};

  return (
    <section className="admin-section">
      <h2>Content Audit</h2>

      <div className="admin-kpis" style={{ marginBottom: '24px' }}>
        <div className="admin-kpi">
          <span className="admin-kpi-value">{auditReport.totalDays}</span>
          <span className="admin-kpi-label">Total days</span>
        </div>
        <div className="admin-kpi">
          <span className="admin-kpi-value">{auditReport.totalLessons}</span>
          <span className="admin-kpi-label">Total lessons</span>
        </div>
        <div className="admin-kpi">
          <span className="admin-kpi-value">{auditReport.modulesWithObjectives}/{auditReport.totalDays}</span>
          <span className="admin-kpi-label">Modules with objectives</span>
        </div>
      </div>

      <h3 style={{ fontSize: '1rem', marginBottom: '12px' }}>By Technology / Skill Path <span className="audit-hint">(click for preview)</span></h3>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Path</th>
              <th>Days</th>
              <th>Lessons</th>
            </tr>
          </thead>
          <tbody>
            {skillPaths.map(([path, stats]) => (
              <tr
                key={path}
                className="audit-tech-row"
                onClick={() => setPreviewTech(techPreview[path] ? path : null)}
                title="Click for content preview"
              >
                <td>{path}</td>
                <td>{stats.days}</td>
                <td>{stats.lessons}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 style={{ fontSize: '1rem', marginTop: '24px', marginBottom: '12px' }}>Missing Required Fields</h3>
      {Object.keys(missingByField).length === 0 ? (
        <p className="admin-hint" style={{ color: '#059669' }}>✓ All lessons have required fields</p>
      ) : (
        <div className="audit-missing-list">
          {Object.entries(missingByField).map(([field, count]) => {
            const items = missingDetail[field] || [];
            const byTech = groupByTech(items);
            return (
              <details key={field} className="audit-missing-details">
                <summary>
                  <strong>{field}</strong>: {count} lessons <PriorityBadge field={field} />
                </summary>
                <div className="audit-missing-by-tech">
                  {Object.entries(byTech).map(([tech, techItems]) => (
                    <div key={tech} className="audit-missing-tech-block">
                      <div className="audit-missing-tech-header">{tech}</div>
                      <ul className="audit-missing-lessons">
                        {techItems.map((it, idx) => (
                          <li key={idx}>Day {it.day} ({it.dayTitle}): {it.lesson} [{it.lessonId}]</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      )}

      <h3 style={{ fontSize: '1rem', marginTop: '24px', marginBottom: '12px' }}>Missing Recommended</h3>
      {Object.keys(recByField).length === 0 ? (
        <p className="admin-hint" style={{ color: '#059669' }}>✓ All lessons have recommended fields</p>
      ) : (
        <div className="audit-missing-list">
          {Object.entries(recByField).map(([field, count]) => {
            const items = recDetail[field] || [];
            const byTech = groupByTech(items);
            return (
              <details key={field} className="audit-missing-details">
                <summary>
                  <strong>{field}</strong>: {count} lessons <PriorityBadge field={field} />
                </summary>
                <div className="audit-missing-by-tech">
                  {Object.entries(byTech).map(([tech, techItems]) => (
                    <div key={tech} className="audit-missing-tech-block">
                      <div className="audit-missing-tech-header">{tech}</div>
                      <ul className="audit-missing-lessons">
                        {techItems.map((it, idx) => (
                          <li key={idx}>Day {it.day} ({it.dayTitle}): {it.lesson} [{it.lessonId}]</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      )}

      <h3 style={{ fontSize: '1rem', marginTop: '24px', marginBottom: '12px' }}>Content Gaps</h3>
      <ul className="admin-hint" style={{ listStyle: 'disc', paddingLeft: '24px' }}>
        <li>Lessons without quiz: <strong>{auditReport.noQuiz?.length ?? 0}</strong> <PriorityBadge field="noQuiz" /></li>
        <li>Lessons without exercise: <strong>{auditReport.noExercise?.length ?? 0}</strong> <PriorityBadge field="noExercise" /></li>
        <li>Lessons without resources: <strong>{auditReport.noResources?.length ?? 0}</strong> <PriorityBadge field="noResources" /></li>
      </ul>

      <button onClick={onLoad} className="admin-export-btn" style={{ marginTop: '16px' }}>Refresh</button>

      {previewTech && techPreview[previewTech] && (
        <div className="audit-preview-overlay" onClick={() => setPreviewTech(null)}>
          <div className="audit-preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="audit-preview-header">
              <h3>{previewTech}</h3>
              <button type="button" onClick={() => setPreviewTech(null)} className="audit-preview-close">×</button>
            </div>
            <div className="audit-preview-body">
              <p className="audit-preview-intro">High-level content structure:</p>
              {techPreview[previewTech].modules.map((mod, idx) => (
                <div key={idx} className="audit-preview-module">
                  <div className="audit-preview-module-title">Day {mod.day}: {mod.title}</div>
                  <ul className="audit-preview-lessons">
                    {mod.lessons.map((les) => (
                      <li key={les.id}>{les.id} — {les.title}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ContentAuditTab;
