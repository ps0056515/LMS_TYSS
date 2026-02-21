/**
 * Admin Schedule tab — manage today's class schedule.
 * Add/remove lessons for a date. Links to Content Review.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as adminService from '../services/adminService';
import { fetchSkillPaths } from '../services/curriculumService';
import './AdminScheduleTab.css';

function encodeTrackId(name) {
  return encodeURIComponent(name || '');
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function AdminScheduleTab() {
  const [schedule, setSchedule] = useState({});
  const [skillPaths, setSkillPaths] = useState([]);
  const [selectedDate, setSelectedDate] = useState(todayStr());
  const [adding, setAdding] = useState(false);
  const [addTrack, setAddTrack] = useState('');
  const [addDay, setAddDay] = useState('');
  const [addLesson, setAddLesson] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [sched, paths] = await Promise.all([
        adminService.getSchedule(),
        fetchSkillPaths()
      ]);
      setSchedule(sched.schedule || {});
      setSkillPaths(paths || []);
    } catch (e) {
      console.error('Schedule load:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const todaysLessons = schedule[selectedDate] || [];
  const pathByName = {};
  skillPaths.forEach((sp) => { pathByName[sp.name] = sp; });

  const addToSchedule = async () => {
    if (!addTrack || addDay === '' || addLesson === '') return;
    const day = parseInt(addDay, 10);
    const lessonIndex = parseInt(addLesson, 10);
    if (isNaN(day) || isNaN(lessonIndex)) return;
    const sp = pathByName[addTrack];
    if (!sp?.days?.find((d) => d.day === day)?.lessons?.[lessonIndex]) return;
    setSaving(true);
    try {
      const updated = [...todaysLessons, { skillPath: addTrack, day, lessonIndex }];
      await adminService.updateSchedule(selectedDate, updated);
      setSchedule((prev) => ({ ...prev, [selectedDate]: updated }));
      setAdding(false);
      setAddTrack('');
      setAddDay('');
      setAddLesson('');
    } catch (e) {
      console.error('Add failed:', e);
    } finally {
      setSaving(false);
    }
  };

  const removeFromSchedule = async (idx) => {
    const updated = todaysLessons.filter((_, i) => i !== idx);
    setSaving(true);
    try {
      await adminService.updateSchedule(selectedDate, updated);
      setSchedule((prev) => ({ ...prev, [selectedDate]: updated }));
    } catch (e) {
      console.error('Remove failed:', e);
    } finally {
      setSaving(false);
    }
  };

  const selectedPath = pathByName[addTrack];
  const days = selectedPath?.days || [];
  const selectedDayData = days.find((d) => d.day === parseInt(addDay, 10));
  const lessons = selectedDayData?.lessons || [];

  if (loading) {
    return <div className="admin-schedule-loading">Loading schedule…</div>;
  }

  return (
    <section className="admin-schedule-section">
      <h2>Today&apos;s Class / Schedule</h2>
      <p className="admin-schedule-hint">
        Add lessons to a date. Students see them in &quot;Today&apos;s Class&quot; on the Hub.
      </p>

      <div className="admin-schedule-date-row">
        <label htmlFor="admin-schedule-date">Date:</label>
        <input
          id="admin-schedule-date"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="admin-schedule-date-input"
        />
      </div>

      <div className="admin-schedule-todays">
        <h3>{selectedDate === todayStr() ? "Today's" : 'Scheduled'} Lessons ({todaysLessons.length})</h3>
        {todaysLessons.length === 0 ? (
          <p className="admin-schedule-empty">No lessons scheduled. Add one below.</p>
        ) : (
          <ul className="admin-schedule-list">
            {todaysLessons.map((item, idx) => {
              const sp = pathByName[item.skillPath];
              const dayData = sp?.days?.find((d) => d.day === item.day);
              const les = dayData?.lessons?.[item.lessonIndex];
              return (
                <li key={idx} className="admin-schedule-item">
                  <div>
                    <Link
                      to={`/app/learn/${encodeTrackId(item.skillPath)}?day=${item.day}&lesson=${item.lessonIndex}`}
                      className="admin-schedule-lesson-link"
                    >
                      {les?.title || `Day ${item.day} Lesson ${item.lessonIndex}`}
                    </Link>
                    <span className="admin-schedule-meta">{item.skillPath} · {dayData?.title || `Day ${item.day}`}</span>
                  </div>
                  <div className="admin-schedule-item-actions">
                    <Link to={`/admin?tab=content&day=${item.day}&lesson=${item.lessonIndex}`} className="admin-schedule-edit-btn">
                      Edit Content
                    </Link>
                    <button type="button" onClick={() => removeFromSchedule(idx)} disabled={saving} className="admin-schedule-remove-btn">
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {adding ? (
        <div className="admin-schedule-add-form">
          <h4>Add lesson to {selectedDate}</h4>
          <div className="admin-schedule-add-row">
            <label>Track:</label>
            <select value={addTrack} onChange={(e) => { setAddTrack(e.target.value); setAddDay(''); setAddLesson(''); }}>
              <option value="">Select track…</option>
              {skillPaths.map((sp) => (
                <option key={sp.name} value={sp.name}>{sp.name}</option>
              ))}
            </select>
          </div>
          <div className="admin-schedule-add-row">
            <label>Day:</label>
            <select value={addDay} onChange={(e) => { setAddDay(e.target.value); setAddLesson(''); }}>
              <option value="">Select day…</option>
              {days.map((d) => (
                <option key={d.day} value={d.day}>{d.chapter || d.title}</option>
              ))}
            </select>
          </div>
          <div className="admin-schedule-add-row">
            <label>Lesson:</label>
            <select value={addLesson} onChange={(e) => setAddLesson(e.target.value)}>
              <option value="">Select lesson…</option>
              {lessons.map((l, i) => (
                <option key={i} value={i}>{l?.title}</option>
              ))}
            </select>
          </div>
          <div className="admin-schedule-add-actions">
            <button type="button" onClick={addToSchedule} disabled={saving || !addTrack || addDay === '' || addLesson === ''} className="admin-export-btn">
              {saving ? 'Adding…' : 'Add'}
            </button>
            <button type="button" onClick={() => setAdding(false)} className="admin-schedule-cancel-btn">Cancel</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setAdding(true)} className="admin-export-btn">
          + Add lesson to schedule
        </button>
      )}
    </section>
  );
}
