/**
 * Unit tests for ContentAuditTab component.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import ContentAuditTab from '../ContentAuditTab';

describe('ContentAuditTab', () => {
  test('shows load button when no audit report', () => {
    const onLoad = jest.fn();
    render(<ContentAuditTab auditReport={null} onLoad={onLoad} loading={false} />);
    expect(screen.getByText('Load Audit Report')).toBeInTheDocument();
  });

  test('shows loading state', () => {
    render(<ContentAuditTab auditReport={null} onLoad={() => {}} loading={true} />);
    expect(screen.getByText(/Loading content audit/)).toBeInTheDocument();
  });

  test('shows KPIs when report loaded', () => {
    const report = {
      totalDays: 5,
      totalLessons: 20,
      modulesWithObjectives: 4,
      bySkillPath: { Java: { days: 3, lessons: 12 } },
      missingRequiredByField: {},
      missingRecommendedByField: {},
      missingRequiredDetail: {},
      missingRecommendedDetail: {},
      techPreview: {}
    };
    render(<ContentAuditTab auditReport={report} onLoad={() => {}} loading={false} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
  });
});
