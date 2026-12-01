import { QUESTION_BANK, SUBJECTS } from '../data/questionBank.js';
import { isValidQuestion } from './examEngine.js';

/**
 * ============================================================================
 * LOCAL STORAGE & BACKUP MANAGER
 * ============================================================================
 * Keys used:
 *  - `jee_mock_users`        : Map of username -> user profile (password, history, attemptedQuestionIds)
 *  - `jee_mock_session`      : Currently logged-in username
 *  - `jee_mock_custom_bank`  : User-added / edited / overridden questions
 * ============================================================================
 */

const USERS_KEY = 'jee_mock_users';
const SESSION_KEY = 'jee_mock_session';
const CUSTOM_BANK_KEY = 'jee_mock_custom_bank';

function safeReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------------------------------------------------------------------------
// User Accounts & Auth
// ---------------------------------------------------------------------------

export function getAllUsers() {
  const users = safeReadJSON(USERS_KEY, {});
  return typeof users === 'object' && !Array.isArray(users) ? users : {};
}

export function getCurrentUsername() {
  return localStorage.getItem(SESSION_KEY) || null;
}

export function getCurrentUser() {
  const username = getCurrentUsername();
  if (!username) return null;
  const users = getAllUsers();
  return users[username] || null;
}

function createEmptyUserProfile(username, password) {
  return {
    username,
    password,
    createdAt: new Date().toISOString(),
    attemptedQuestionIds: [],
    testHistory: [],
  };
}

export function registerUser(username, password) {
  const cleanUser = username.trim();
  if (!cleanUser || cleanUser.length < 3) {
    return { ok: false, error: 'Username must be at least 3 characters.' };
  }
  if (!password || password.length < 4) {
    return { ok: false, error: 'Password must be at least 4 characters.' };
  }

  const users = getAllUsers();
  const existingKey = Object.keys(users).find(
    (k) => k.toLowerCase() === cleanUser.toLowerCase()
  );
  if (existingKey) {
    return { ok: false, error: 'An account with this username already exists.' };
  }

  const profile = createEmptyUserProfile(cleanUser, password);
  users[cleanUser] = profile;
  safeWriteJSON(USERS_KEY, users);
  localStorage.setItem(SESSION_KEY, cleanUser);
  return { ok: true, user: profile };
}

export function loginUser(username, password) {
  const cleanUser = username.trim();
  const users = getAllUsers();
  const matchedKey = Object.keys(users).find(
    (k) => k.toLowerCase() === cleanUser.toLowerCase()
  );

  if (!matchedKey) {
    return { ok: false, error: 'User not found. Please Sign Up first.' };
  }
  const user = users[matchedKey];
  if (user.password !== password) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }

  localStorage.setItem(SESSION_KEY, matchedKey);
  return { ok: true, user };
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

// ---------------------------------------------------------------------------
// Test History & Attempted Question Persistence
// ---------------------------------------------------------------------------

export function saveCompletedTest(username, testRecord, newlyAttemptedIds) {
  const users = getAllUsers();
  const user = users[username];
  if (!user) return null;

  const existingIds = new Set(user.attemptedQuestionIds || []);
  for (const id of newlyAttemptedIds) {
    if (id) existingIds.add(id);
  }

  const updatedUser = {
    ...user,
    attemptedQuestionIds: Array.from(existingIds),
    testHistory: [testRecord, ...(user.testHistory || [])],
  };

  users[username] = updatedUser;
  safeWriteJSON(USERS_KEY, users);
  return updatedUser;
}

export function resetAttemptedHistory(username) {
  const users = getAllUsers();
  const user = users[username];
  if (!user) return null;

  const updatedUser = {
    ...user,
    attemptedQuestionIds: [],
  };

  users[username] = updatedUser;
  safeWriteJSON(USERS_KEY, users);
  return updatedUser;
}

/**
 * Resets attemptedQuestionIds ONLY for a specific subject + chapter (and optional examLevel).
 */
export function resetChapterAttemptedHistory(username, subject, chapter, examLevel, allQuestions) {
  const users = getAllUsers();
  const user = users[username];
  if (!user) return null;

  const targetIds = new Set(
    allQuestions
      .filter(
        (q) =>
          q.subject === subject &&
          q.chapter === chapter &&
          (!examLevel || q.examLevel === examLevel)
      )
      .map((q) => q.id)
  );

  const updatedUser = {
    ...user,
    attemptedQuestionIds: (user.attemptedQuestionIds || []).filter((id) => !targetIds.has(id)),
  };

  users[username] = updatedUser;
  safeWriteJSON(USERS_KEY, users);
  return updatedUser;
}

// ---------------------------------------------------------------------------
// Custom Question Bank Overrides (Add / Edit / Delete without losing built-ins)
// ---------------------------------------------------------------------------

export function getCustomBankState() {
  const state = safeReadJSON(CUSTOM_BANK_KEY, { additions: [], deletedIds: [] });
  return {
    additions: Array.isArray(state.additions) ? state.additions : [],
    deletedIds: Array.isArray(state.deletedIds) ? state.deletedIds : [],
  };
}

export function getEffectiveQuestionBank() {
  const { additions, deletedIds } = getCustomBankState();
  const deletedSet = new Set(deletedIds);
  const byId = new Map();

  for (const q of QUESTION_BANK) {
    if (!deletedSet.has(q.id) && isValidQuestion(q)) {
      byId.set(q.id, { ...q, isCustom: false });
    }
  }

  for (const q of additions) {
    if (!deletedSet.has(q.id) && isValidQuestion(q)) {
      byId.set(q.id, { ...q, isCustom: true });
    }
  }

  return Array.from(byId.values());
}

export function saveCustomQuestion(questionObj) {
  if (!isValidQuestion(questionObj)) {
    return { ok: false, error: 'Invalid question schema. Please check all required fields.' };
  }
  const state = getCustomBankState();
  const filteredAdditions = state.additions.filter((q) => q.id !== questionObj.id);
  const filteredDeleted = state.deletedIds.filter((id) => id !== questionObj.id);

  const nextState = {
    additions: [{ ...questionObj, isCustom: true }, ...filteredAdditions],
    deletedIds: filteredDeleted,
  };
  safeWriteJSON(CUSTOM_BANK_KEY, nextState);
  return { ok: true, questions: getEffectiveQuestionBank() };
}

/**
 * Saves a validated batch of custom questions to localStorage.
 * Checks for duplicate IDs against existing active bank unless overwriteDuplicates is true.
 */
export function saveCustomQuestionsBatch(questionsArray, { overwriteDuplicates = false } = {}) {
  if (!Array.isArray(questionsArray) || questionsArray.length === 0) {
    return { ok: false, error: 'No questions provided to import.' };
  }

  const existingIds = new Set(getEffectiveQuestionBank().map((q) => q.id));
  const state = getCustomBankState();

  const seenBatchIds = new Set();
  const imported = [];
  const skippedDuplicates = [];
  const invalidEntries = [];

  for (let i = 0; i < questionsArray.length; i += 1) {
    const q = questionsArray[i];
    if (!isValidQuestion(q)) {
      invalidEntries.push({ index: i, id: q?.id || `Item #${i + 1}` });
      continue;
    }
    if (seenBatchIds.has(q.id)) {
      skippedDuplicates.push(q.id);
      continue;
    }
    if (existingIds.has(q.id) && !overwriteDuplicates) {
      skippedDuplicates.push(q.id);
      continue;
    }
    seenBatchIds.add(q.id);
    imported.push({ ...q, isCustom: true });
  }

  if (imported.length === 0) {
    return {
      ok: false,
      error:
        skippedDuplicates.length > 0
          ? `All ${skippedDuplicates.length} question(s) were skipped because their IDs already exist (enable "Overwrite duplicate IDs" to replace them).`
          : 'No valid questions found in the batch.',
      skippedDuplicates,
      invalidEntries,
    };
  }

  const importedIdSet = new Set(imported.map((q) => q.id));
  const filteredAdditions = state.additions.filter((q) => !importedIdSet.has(q.id));
  const filteredDeleted = state.deletedIds.filter((id) => !importedIdSet.has(id));

  const nextState = {
    additions: [...imported, ...filteredAdditions],
    deletedIds: filteredDeleted,
  };
  safeWriteJSON(CUSTOM_BANK_KEY, nextState);

  return {
    ok: true,
    importedCount: imported.length,
    skippedDuplicates,
    invalidEntries,
    questions: getEffectiveQuestionBank(),
  };
}

export function deleteQuestionById(questionId) {
  const state = getCustomBankState();
  const nextState = {
    additions: state.additions.filter((q) => q.id !== questionId),
    deletedIds: Array.from(new Set([...state.deletedIds, questionId])),
  };
  safeWriteJSON(CUSTOM_BANK_KEY, nextState);
  return getEffectiveQuestionBank();
}

export function resetCustomBankChanges() {
  localStorage.removeItem(CUSTOM_BANK_KEY);
  return getEffectiveQuestionBank();
}

// ---------------------------------------------------------------------------
// JSON Backup & Restore (Portable Progress File)
// ---------------------------------------------------------------------------

export function exportUserBackup(username) {
  const users = getAllUsers();
  const user = users[username];
  if (!user) return null;

  const customBank = getCustomBankState();
  return {
    app: 'NTA_JEE_MOCK_STUDIO',
    version: 1,
    exportedAt: new Date().toISOString(),
    user,
    customBank,
  };
}

export function importUserBackup(rawJsonString) {
  try {
    const parsed = JSON.parse(rawJsonString);
    if (!parsed || parsed.app !== 'NTA_JEE_MOCK_STUDIO' || !parsed.user?.username) {
      return { ok: false, error: 'Invalid backup file format. Expected an NTA JEE Mock Studio backup JSON.' };
    }

    const users = getAllUsers();
    const importedUser = parsed.user;
    users[importedUser.username] = {
      username: importedUser.username,
      password: importedUser.password || '1234',
      createdAt: importedUser.createdAt || new Date().toISOString(),
      attemptedQuestionIds: Array.isArray(importedUser.attemptedQuestionIds)
        ? importedUser.attemptedQuestionIds
        : [],
      testHistory: Array.isArray(importedUser.testHistory)
        ? importedUser.testHistory
        : [],
    };
    safeWriteJSON(USERS_KEY, users);
    localStorage.setItem(SESSION_KEY, importedUser.username);

    if (parsed.customBank && typeof parsed.customBank === 'object') {
      safeWriteJSON(CUSTOM_BANK_KEY, {
        additions: Array.isArray(parsed.customBank.additions) ? parsed.customBank.additions : [],
        deletedIds: Array.isArray(parsed.customBank.deletedIds) ? parsed.customBank.deletedIds : [],
      });
    }

    return { ok: true, user: users[importedUser.username] };
  } catch (err) {
    return { ok: false, error: `Could not parse JSON file: ${err.message}` };
  }
}

// ---------------------------------------------------------------------------
// Dashboard Analytics Aggregators
// ---------------------------------------------------------------------------

export function computeUserStats(user) {
  const history = user?.testHistory || [];
  const subjectAgg = {};
  for (const s of SUBJECTS) {
    subjectAgg[s] = { correct: 0, partial: 0, incorrect: 0, unattempted: 0, scored: 0, maxScore: 0 };
  }

  let totalCorrect = 0;
  let totalAttemptedQuestions = 0;
  let totalScored = 0;
  let totalMax = 0;

  for (const test of history) {
    totalScored += test.totalScore || 0;
    totalMax += test.maxScore || 0;
    for (const s of SUBJECTS) {
      const sb = test.subjectBreakdown?.[s];
      if (!sb) continue;
      subjectAgg[s].correct += sb.correct || 0;
      subjectAgg[s].partial += sb.partial || 0;
      subjectAgg[s].incorrect += sb.incorrect || 0;
      subjectAgg[s].unattempted += sb.unattempted || 0;
      subjectAgg[s].scored += sb.score || 0;
      subjectAgg[s].maxScore += sb.maxScore || 0;

      totalCorrect += sb.correct || 0;
      totalAttemptedQuestions += (sb.correct || 0) + (sb.partial || 0) + (sb.incorrect || 0);
    }
  }

  const overallAccuracy =
    totalAttemptedQuestions > 0
      ? Math.round((totalCorrect / totalAttemptedQuestions) * 100)
      : 0;

  const subjectMastery = {};
  for (const s of SUBJECTS) {
    const agg = subjectAgg[s];
    const attempted = agg.correct + agg.partial + agg.incorrect;
    const accuracy = attempted > 0 ? Math.round((agg.correct / attempted) * 100) : 0;
    const scorePct = agg.maxScore > 0 ? Math.max(0, Math.round((agg.scored / agg.maxScore) * 100)) : 0;
    subjectMastery[s] = {
      ...agg,
      attempted,
      accuracy,
      scorePct,
    };
  }

  return {
    testsTaken: history.length,
    overallAccuracy,
    avgScorePct: totalMax > 0 ? Math.max(0, Math.round((totalScored / totalMax) * 100)) : 0,
    attemptedCount: (user?.attemptedQuestionIds || []).length,
    subjectMastery,
  };
}
