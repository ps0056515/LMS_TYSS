/**
 * First-time onboarding modal for new users.
 * Explains the Hub, learning flow, and key actions.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './OnboardingModal.css';

const STORAGE_KEY = 'skillforge_onboarding_seen';
const INTERESTS_KEY = 'skillforge_interests';

export function hasSeenOnboarding() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markOnboardingSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, 'true');
  } catch {}
}

export function getSavedInterests() {
  try {
    const s = localStorage.getItem(INTERESTS_KEY);
    return s ? JSON.parse(s) : [];
  } catch {
    return [];
  }
}

const INTEREST_OPTIONS = [
  { id: 'backend', label: 'Backend', icon: '⚙️' },
  { id: 'frontend', label: 'Frontend', icon: '🌐' },
  { id: 'data', label: 'Data & ML', icon: '📊' },
  { id: 'cloud', label: 'Cloud & DevOps', icon: '☁️' },
  { id: 'algorithms', label: 'Algorithms', icon: '🧩' },
];

const STEPS = [
  {
    title: 'Welcome to SkillForge',
    body: 'You\'re in the Hub — your learning home. Pick a track, open a lesson, and start building real skills.',
    icon: '👋',
  },
  {
    title: 'Read → Code → Review',
    body: 'Each lesson follows a simple flow: read the content, practice in the live editor, then reinforce with review mode. Optional read-aloud for accessibility.',
    icon: '📖',
  },
  {
    title: 'What do you want to learn?',
    body: 'Select your interests to get personalized track suggestions. You can change this later.',
    icon: '🎯',
    interests: true,
  },
  {
    title: 'Track your progress',
    body: 'Complete lessons to build streaks. Use Notes, Projects, Interview Prep, and the Sprint timer when you\'re ready. Your progress saves automatically.',
    icon: '📊',
  },
  {
    title: 'You\'re all set',
    body: 'Choose a track below to start. Need help? Check the Help link in the footer or reach out to support.',
    icon: '✨',
  },
];

export default function OnboardingModal({ onClose }) {
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState(getSavedInterests);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const toggleInterest = (id) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (current.interests) {
      try {
        localStorage.setItem(INTERESTS_KEY, JSON.stringify(interests));
      } catch {}
    }
    if (isLast) {
      markOnboardingSeen();
      onClose?.();
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleSkip = () => {
    markOnboardingSeen();
    onClose?.();
  };

  return (
    <div className="onboarding-overlay" onClick={handleSkip}>
      <div className="onboarding-modal" onClick={(e) => e.stopPropagation()}>
        <div className="onboarding-header">
          <span className="onboarding-step-indicator">
            {step + 1} / {STEPS.length}
          </span>
          <button type="button" className="onboarding-skip" onClick={handleSkip}>
            Skip
          </button>
        </div>
        <div className="onboarding-body">
          <span className="onboarding-icon">{current.icon}</span>
          <h2>{current.title}</h2>
          <p>{current.body}</p>
          {current.interests && (
            <div className="onboarding-interests">
              {INTEREST_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`onboarding-interest-chip ${interests.includes(opt.id) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(opt.id)}
                >
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="onboarding-footer">
          <div className="onboarding-dots">
            {STEPS.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`onboarding-dot ${i === step ? 'active' : ''}`}
                onClick={() => setStep(i)}
                aria-label={`Step ${i + 1}`}
              />
            ))}
          </div>
          <button type="button" className="onboarding-next" onClick={handleNext}>
            {isLast ? "Let's go" : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
