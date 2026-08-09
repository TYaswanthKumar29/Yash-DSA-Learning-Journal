// Centralized LocalStorage access. No component should touch
// localStorage directly - everything goes through these helpers.

import { STATUS } from '../data/roadmap';

const ENTRIES_KEY = 'dsa_learning_entries';
const ROADMAP_KEY = 'dsa_roadmap_progress';

// ---------- low level helpers ----------

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (err) {
    console.error(`Failed to read "${key}" from localStorage`, err);
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`Failed to write "${key}" to localStorage`, err);
    return false;
  }
}

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

// ---------- learning entries ----------

export function getEntries() {
  const entries = readJSON(ENTRIES_KEY, []);
  return Array.isArray(entries) ? entries : [];
}

export function saveEntry(entry) {
  const entries = getEntries();
  const newEntry = {
    id: generateId(),
    date: entry.date || todayISO(),
    topic: entry.topic,
    topicId: entry.topicId,
    sectionKey: entry.sectionKey || 'other',
    learned: entry.learned,
    concepts: entry.concepts || '',
    completed: entry.completed ?? true,
    createdAt: new Date().toISOString(),
  };
  entries.push(newEntry);
  writeJSON(ENTRIES_KEY, entries);
  return newEntry;
}

export function updateEntry(id, updates) {
  const entries = getEntries();
  const idx = entries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  entries[idx] = { ...entries[idx], ...updates, id: entries[idx].id };
  writeJSON(ENTRIES_KEY, entries);
  return entries[idx];
}

export function deleteEntry(id) {
  const entries = getEntries();
  const filtered = entries.filter((e) => e.id !== id);
  writeJSON(ENTRIES_KEY, filtered);
  return filtered;
}

export function getEntryById(id) {
  return getEntries().find((e) => e.id === id) || null;
}

// ---------- roadmap progress ----------
// Shape: { [topicId]: 'not_started' | 'in_progress' | 'completed' }

export function getRoadmapProgress() {
  return readJSON(ROADMAP_KEY, {});
}

export function saveRoadmapProgress(progress) {
  writeJSON(ROADMAP_KEY, progress);
  return progress;
}

export function setTopicStatus(topicId, status) {
  const progress = getRoadmapProgress();
  progress[topicId] = status;
  writeJSON(ROADMAP_KEY, progress);
  return progress;
}

export function getTopicStatus(topicId) {
  const progress = getRoadmapProgress();
  return progress[topicId] || STATUS.NOT_STARTED;
}

// ---------- derived stats ----------

export function getStats() {
  const entries = getEntries();
  const progress = getRoadmapProgress();

  const topicsCompleted = Object.values(progress).filter(
    (s) => s === STATUS.COMPLETED
  ).length;

  const notesCount = entries.length;

  const lastDate =
    entries.length > 0
      ? entries.reduce((latest, e) => (e.date > latest ? e.date : latest), entries[0].date)
      : null;

  const { current, longest } = getStreaks(entries);

  return {
    topicsCompleted,
    notesCount,
    currentStreak: current,
    longestStreak: longest,
    lastDate,
  };
}

// Computes current + longest streak (in days) from a list of entries.
// A streak is a run of consecutive calendar days that each have at least
// one entry. The current streak only counts if it includes today or
// yesterday (so it doesn't look "alive" once a day has been missed).
export function getStreaks(entries) {
  if (!entries || entries.length === 0) {
    return { current: 0, longest: 0 };
  }

  const uniqueDays = Array.from(new Set(entries.map((e) => e.date))).sort();
  const dayMs = 24 * 60 * 60 * 1000;

  let longest = 1;
  let run = 1;
  for (let i = 1; i < uniqueDays.length; i++) {
    const prev = new Date(uniqueDays[i - 1] + 'T00:00:00');
    const curr = new Date(uniqueDays[i] + 'T00:00:00');
    const diff = Math.round((curr - prev) / dayMs);
    if (diff === 1) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
  }

  // current streak: walk backwards from the most recent day
  const today = todayISO();
  const lastDay = uniqueDays[uniqueDays.length - 1];
  const daysSinceLast = Math.round(
    (new Date(today + 'T00:00:00') - new Date(lastDay + 'T00:00:00')) / dayMs
  );

  let current = 0;
  if (daysSinceLast <= 1) {
    current = 1;
    for (let i = uniqueDays.length - 1; i > 0; i--) {
      const prev = new Date(uniqueDays[i - 1] + 'T00:00:00');
      const curr = new Date(uniqueDays[i] + 'T00:00:00');
      const diff = Math.round((curr - prev) / dayMs);
      if (diff === 1) {
        current += 1;
      } else {
        break;
      }
    }
  }

  return { current, longest };
}

// ---------- export / import / clear ----------

export function exportAllData() {
  const data = {
    dsa_learning_entries: getEntries(),
    dsa_roadmap_progress: getRoadmapProgress(),
    exportedAt: new Date().toISOString(),
    version: 1,
  };
  return data;
}

export function importAllData(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid backup file.');
  }
  if (Array.isArray(data.dsa_learning_entries)) {
    writeJSON(ENTRIES_KEY, data.dsa_learning_entries);
  }
  if (data.dsa_roadmap_progress && typeof data.dsa_roadmap_progress === 'object') {
    writeJSON(ROADMAP_KEY, data.dsa_roadmap_progress);
  }
  return true;
}

export function clearAllData() {
  localStorage.removeItem(ENTRIES_KEY);
  localStorage.removeItem(ROADMAP_KEY);
}
