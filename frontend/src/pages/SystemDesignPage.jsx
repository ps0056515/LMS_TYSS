/**
 * System Design problems — senior interview prep.
 * Browse design problems: requirements, scale, components, trade-offs.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import './SystemDesignPage.css';

const API = process.env.REACT_APP_API_URL || '/api';

function SystemDesignDetail({ problemId }) {
  const [problem, setProblem] = useState(null);
  useEffect(() => {
    axios.get(`${API}/system-design/${problemId}`).then((r) => setProblem(r.data.problem));
  }, [problemId]);

  if (!problem) return <div className="sys-loading">Loading…</div>;

  return (
    <div className="sys-detail">
      <h1>{problem.title}</h1>
      <span className={`sys-diff ${problem.difficulty}`}>{problem.difficulty}</span>
      <p className="sys-desc">{problem.description}</p>

      <section>
        <h3>Requirements</h3>
        <ul>
          {problem.requirements?.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Scale</h3>
        <p>{problem.scale}</p>
      </section>

      <section>
        <h3>Components</h3>
        <ul>
          {problem.components?.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Trade-offs</h3>
        <ul>
          {problem.tradeOffs?.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Hints</h3>
        <ul className="sys-hints">
          {problem.hints?.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function SystemDesignPage() {
  const { problemId } = useParams();
  const [problems, setProblems] = useState([]);

  useEffect(() => {
    axios.get(`${API}/system-design`).then((r) => setProblems(r.data.problems || []));
  }, []);

  if (problemId) {
    return (
      <PageLayout maxWidth="medium" breadcrumb={<Link to="/system-design">← Back</Link>}>
        <SystemDesignDetail problemId={problemId} />
      </PageLayout>
    );
  }

  const sidebar = (
    <>
      <div className="sidebar-block">
        <h3>Quick links</h3>
        <ul>
          <li><Link to="/coding">Coding Problems</Link></li>
          <li><Link to="/behavioral">Behavioral Prep</Link></li>
          <li><Link to="/app/interviews">AI Mock Interview</Link></li>
        </ul>
      </div>
    </>
  );

  return (
    <PageLayout maxWidth="wide" withSidebar sidebar={sidebar}>
        <PageHero
          icon="🏗️"
          title="System Design"
          description="Practice designing scalable systems for senior interviews. Each problem covers requirements, scale, components, and trade-offs."
          stats={[
            { label: 'Problems', value: problems.length }
          ]}
        />
      <div className="sys-grid sys-grid-enhanced">
        {problems.map((p, i) => (
          <Link
            key={p.id}
            to={`/system-design/${p.id}`}
            className="sys-card sys-card-enhanced"
            style={{ '--card-accent': `hsl(${(i * 55 + 200) % 360}, 55%, 42%)` }}
          >
            <div className="sys-card-thumb" />
            <div className="sys-card-body">
              <span className={`sys-card-diff ${p.difficulty}`}>{p.difficulty}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}

export default SystemDesignPage;
