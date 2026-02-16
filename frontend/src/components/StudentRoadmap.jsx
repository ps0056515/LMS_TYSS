import React, { useState } from 'react';
import { STUDENT_ROADMAPS } from '../data/studentRoadmaps';
import './StudentRoadmap.css';

function StudentRoadmap({ skillPaths = [], selectedSkillPath, onSelectTech }) {
  const techKeys = Object.keys(STUDENT_ROADMAPS);
  const availableTechs = skillPaths?.length
    ? techKeys.filter((t) => skillPaths.some((sp) => sp.name === t))
    : techKeys;

  const [activeTech, setActiveTech] = useState(selectedSkillPath || availableTechs[0] || techKeys[0]);
  const roadmap = STUDENT_ROADMAPS[activeTech] || STUDENT_ROADMAPS['Java Full Stack'];
  const stages = roadmap?.stages || [];

  const handleTechClick = (tech) => {
    setActiveTech(tech);
    onSelectTech?.(tech);
  };

  return (
    <section className="student-roadmap">
      <div className="student-roadmap-header">
        <h2>Learning Roadmap</h2>
        <p className="student-roadmap-subtitle">Your path from basics to advanced — choose a technology to explore</p>
      </div>

      <div className="student-roadmap-tech-tabs">
        {availableTechs.map((tech) => {
          const config = STUDENT_ROADMAPS[tech];
          return (
            <button
              key={tech}
              type="button"
              className={`student-roadmap-tab ${activeTech === tech ? 'active' : ''}`}
              onClick={() => handleTechClick(tech)}
              style={activeTech === tech && config?.color ? { borderColor: config.color, color: config.color } : {}}
            >
              <span className="tab-icon">{config?.icon || '•'}</span>
              {tech}
            </button>
          );
        })}
      </div>

      <div className="student-roadmap-content">
        <div className="student-roadmap-title" style={{ color: roadmap?.color || '#667eea' }}>
          <span className="roadmap-tech-icon">{roadmap?.icon}</span>
          {activeTech} Roadmap <span className="roadmap-badge">Basic → Advanced</span>
        </div>

        <div className="student-roadmap-path">
          {stages.map((stage, idx) => (
            <div key={idx} className="student-roadmap-stage-wrapper">
              {idx > 0 && <div className="roadmap-connector" />}
              <div className="student-roadmap-stage">
                <div className="stage-number">{idx + 1}</div>
                <h3 className="stage-title">{stage.title}</h3>
                <ul className="stage-topics">
                  {stage.topics.map((topic, i) => (
                    <li key={i}>{topic}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StudentRoadmap;
