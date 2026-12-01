import { CHAPTER_CATALOG, SUBJECTS } from '../data/questionBank.js';

/**
 * Validates that a question object is well-formed and safe to render.
 * Guarantees zero undefined, null, or malformed questions ever enter an exam.
 */
export function isValidQuestion(q) {
  if (!q || typeof q !== 'object') return false;
  if (!q.id || typeof q.id !== 'string') return false;
  if (!SUBJECTS.includes(q.subject)) return false;
  if (!q.chapter || typeof q.chapter !== 'string') return false;
  if (q.examLevel !== 'Main' && q.examLevel !== 'Advanced') return false;
  if (!q.question || typeof q.question !== 'string' || !q.question.trim()) return false;
  if (!q.solution || typeof q.solution !== 'string') return false;

  if (q.type === 'SCQ') {
    return (
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.every((opt) => typeof opt === 'string' && opt.length > 0) &&
      Number.isInteger(q.correctAnswer) &&
      q.correctAnswer >= 0 &&
      q.correctAnswer < 4
    );
  }

  if (q.type === 'MCQ') {
    return (
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.every((opt) => typeof opt === 'string' && opt.length > 0) &&
      Array.isArray(q.correctAnswer) &&
      q.correctAnswer.length > 0 &&
      q.correctAnswer.every((idx) => Number.isInteger(idx) && idx >= 0 && idx < 4)
    );
  }

  if (q.type === 'NUMERICAL') {
    return typeof q.correctAnswer === 'number' && Number.isFinite(q.correctAnswer);
  }

  if (q.type === 'MATRIX') {
    return (
      Array.isArray(q.matrixRows) &&
      q.matrixRows.length === 4 &&
      Array.isArray(q.matrixCols) &&
      q.matrixCols.length >= 4 &&
      q.correctAnswer &&
      typeof q.correctAnswer === 'object'
    );
  }

  return false;
}

/**
 * Fisher-Yates unbiased shuffle. Returns a new shuffled array.
 */
export function fisherYatesShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns chapter-by-chapter availability counts for a given examLevel and user attempted IDs.
 */
export function getAvailabilityMap(allQuestions, examLevel, attemptedIds = []) {
  const attemptedSet = new Set(attemptedIds);
  const validPool = allQuestions.filter(
    (q) => isValidQuestion(q) && q.examLevel === examLevel
  );

  const map = {};
  for (const subject of SUBJECTS) {
    map[subject] = {};
    for (const ch of CHAPTER_CATALOG[subject] || []) {
      map[subject][ch.name] = { total: 0, unattempted: 0 };
    }
  }

  for (const q of validPool) {
    if (!map[q.subject]) map[q.subject] = {};
    if (!map[q.subject][q.chapter]) {
      map[q.subject][q.chapter] = { total: 0, unattempted: 0 };
    }
    map[q.subject][q.chapter].total += 1;
    if (!attemptedSet.has(q.id)) {
      map[q.subject][q.chapter].unattempted += 1;
    }
  }

  return map;
}

/**
 * Generates an exam test paper strictly filtered by examLevel, selectedChapters,
 * and anti-repetition attemptedQuestionIds.
 *
 * Returns { questionsBySubject, flatQuestions, warnings, exhaustedChapters }
 */
export function buildTestPaper({
  allQuestions,
  examLevel,
  selectedChaptersBySubject,
  questionsPerSubject,
  attemptedIds = [],
  allowAttemptedFallback = false,
}) {
  const attemptedSet = new Set(attemptedIds);
  const warnings = [];
  const exhaustedChapters = [];
  const questionsBySubject = {};
  const flatQuestions = [];

  for (const subject of SUBJECTS) {
    const selectedChapters = selectedChaptersBySubject[subject] || [];
    if (selectedChapters.length === 0) continue;

    const selectedChapterSet = new Set(selectedChapters);
    const targetCount = Math.max(1, Number(questionsPerSubject[subject] || 0));

    // Strict filter by validity, examLevel, subject, and exact selectedChapters
    const matchingValid = allQuestions.filter(
      (q) =>
        isValidQuestion(q) &&
        q.examLevel === examLevel &&
        q.subject === subject &&
        selectedChapterSet.has(q.chapter)
    );

    const unattemptedPool = matchingValid.filter((q) => !attemptedSet.has(q.id));
    const attemptedPool = matchingValid.filter((q) => attemptedSet.has(q.id));

    // Check chapter-level exhaustion for warning transparency
    for (const ch of selectedChapters) {
      const chUnattempted = unattemptedPool.filter((q) => q.chapter === ch).length;
      const chTotal = matchingValid.filter((q) => q.chapter === ch).length;
      if (chTotal > 0 && chUnattempted === 0) {
        exhaustedChapters.push(`${subject}: ${ch}`);
      }
    }

    const shuffledFresh = fisherYatesShuffle(unattemptedPool);
    let picked = shuffledFresh.slice(0, targetCount);

    if (picked.length < targetCount && allowAttemptedFallback && attemptedPool.length > 0) {
      const needed = targetCount - picked.length;
      const reused = fisherYatesShuffle(attemptedPool).slice(0, needed);
      picked = [...picked, ...reused];
      warnings.push(
        `${subject}: Only ${shuffledFresh.length} unattempted questions available; included ${reused.length} previously attempted question(s) for practice.`
      );
    } else if (picked.length < targetCount) {
      warnings.push(
        `${subject}: Requested ${targetCount} questions, found ${picked.length} unattempted matching JEE ${examLevel} question(s).`
      );
    }

    // Final validation guard — zero undefined/mismatched items ever
    picked = picked.filter(
      (q) =>
        isValidQuestion(q) &&
        q.subject === subject &&
        q.examLevel === examLevel &&
        selectedChapterSet.has(q.chapter)
    );

    if (picked.length > 0) {
      questionsBySubject[subject] = picked;
      flatQuestions.push(...picked);
    }
  }

  return {
    questionsBySubject,
    flatQuestions,
    warnings,
    exhaustedChapters,
  };
}

/**
 * Returns max marks and negative marks description for a question under examLevel.
 */
export function getQuestionMarkingScheme(question) {
  if (question.examLevel === 'Main') {
    return {
      maxMarks: 4,
      negativeMarks: -1,
      label: '+4 / -1',
      ruleText: 'JEE Main: +4 for correct, -1 for incorrect, 0 if unattempted',
    };
  }

  // JEE Advanced marking scheme
  switch (question.type) {
    case 'SCQ':
      return {
        maxMarks: 3,
        negativeMarks: -1,
        label: '+3 / -1',
        ruleText: 'JEE Advanced SCQ: +3 correct, -1 incorrect, 0 unattempted',
      };
    case 'MCQ':
      return {
        maxMarks: 4,
        negativeMarks: -2,
        label: '+4 (Partial) / -2',
        ruleText:
          'JEE Advanced MCQ: +4 all correct; +3/+2/+1 partial (if no wrong option); -2 if any wrong option selected',
      };
    case 'NUMERICAL':
      return {
        maxMarks: 4,
        negativeMarks: 0,
        label: '+4 / 0',
        ruleText: 'JEE Advanced Numerical: +4 correct, 0 incorrect/unattempted',
      };
    case 'MATRIX':
      return {
        maxMarks: 4,
        negativeMarks: 0,
        label: '+1 per row (Max +4)',
        ruleText: 'JEE Advanced Matrix-Match: +1 for each completely matched row (Max +4, 0 negative)',
      };
    default:
      return { maxMarks: 4, negativeMarks: 0, label: '+4 / 0', ruleText: '' };
  }
}

/**
 * Checks whether a user response is considered "answered" (non-empty).
 */
export function isResponseAttempted(question, response) {
  if (response === null || response === undefined) return false;
  if (question.type === 'SCQ') {
    return Number.isInteger(response) && response >= 0 && response < 4;
  }
  if (question.type === 'MCQ') {
    return Array.isArray(response) && response.length > 0;
  }
  if (question.type === 'NUMERICAL') {
    return String(response).trim() !== '' && Number.isFinite(Number(response));
  }
  if (question.type === 'MATRIX') {
    if (typeof response !== 'object') return false;
    return Object.values(response).some((arr) => Array.isArray(arr) && arr.length > 0);
  }
  return false;
}

/**
 * Grades a single question response according to official JEE Main / Advanced rules.
 * Returns { status: 'correct' | 'partial' | 'incorrect' | 'unattempted', marksAwarded, maxMarks }
 */
export function evaluateQuestion(question, response) {
  const { maxMarks } = getQuestionMarkingScheme(question);

  if (!isResponseAttempted(question, response)) {
    return { status: 'unattempted', marksAwarded: 0, maxMarks };
  }

  if (question.examLevel === 'Main') {
    if (question.type === 'SCQ') {
      const isRight = response === question.correctAnswer;
      return {
        status: isRight ? 'correct' : 'incorrect',
        marksAwarded: isRight ? 4 : -1,
        maxMarks: 4,
      };
    }
    if (question.type === 'NUMERICAL') {
      const tol = typeof question.tolerance === 'number' ? question.tolerance : 0.01;
      const isRight = Math.abs(Number(response) - Number(question.correctAnswer)) <= tol;
      return {
        status: isRight ? 'correct' : 'incorrect',
        marksAwarded: isRight ? 4 : -1,
        maxMarks: 4,
      };
    }
  }

  // JEE Advanced grading
  if (question.type === 'SCQ') {
    const isRight = response === question.correctAnswer;
    return {
      status: isRight ? 'correct' : 'incorrect',
      marksAwarded: isRight ? 3 : -1,
      maxMarks: 3,
    };
  }

  if (question.type === 'MCQ') {
    const correctSet = new Set(question.correctAnswer);
    const chosen = [...new Set(response)];
    const hasWrong = chosen.some((idx) => !correctSet.has(idx));

    if (hasWrong) {
      return { status: 'incorrect', marksAwarded: -2, maxMarks: 4 };
    }
    if (chosen.length === correctSet.size) {
      return { status: 'correct', marksAwarded: 4, maxMarks: 4 };
    }
    // Official JEE Advanced partial marking
    let partial = 0;
    if (correctSet.size === 4 && chosen.length === 3) partial = 3;
    else if (correctSet.size >= 3 && chosen.length === 2) partial = 2;
    else if (correctSet.size >= 2 && chosen.length === 1) partial = 1;
    else partial = chosen.length;

    return { status: 'partial', marksAwarded: partial, maxMarks: 4 };
  }

  if (question.type === 'NUMERICAL') {
    const tol = typeof question.tolerance === 'number' ? question.tolerance : 0.01;
    const isRight = Math.abs(Number(response) - Number(question.correctAnswer)) <= tol;
    return {
      status: isRight ? 'correct' : 'incorrect',
      marksAwarded: isRight ? 4 : 0,
      maxMarks: 4,
    };
  }

  if (question.type === 'MATRIX') {
    const rowKeys = Object.keys(question.correctAnswer);
    let matchedRows = 0;
    for (const rowKey of rowKeys) {
      const expected = [...(question.correctAnswer[rowKey] || [])].sort().join(',');
      const actual = [...(response[rowKey] || [])].sort().join(',');
      if (expected === actual && expected.length > 0) {
        matchedRows += 1;
      }
    }
    if (matchedRows === rowKeys.length) {
      return { status: 'correct', marksAwarded: 4, maxMarks: 4 };
    }
    if (matchedRows > 0) {
      return { status: 'partial', marksAwarded: matchedRows, maxMarks: 4 };
    }
    return { status: 'incorrect', marksAwarded: 0, maxMarks: 4 };
  }

  return { status: 'unattempted', marksAwarded: 0, maxMarks };
}

/**
 * Estimates an indicative JEE Main / Advanced percentile from score percentage.
 */
export function estimatePercentile(score, maxScore) {
  if (maxScore <= 0) return '0.00';
  const pct = Math.max(0, (score / maxScore) * 100);
  // Realistic nonlinear mapping calibrated to typical JEE score-vs-percentile curves
  let percentile;
  if (pct >= 85) percentile = 99.5 + ((pct - 85) / 15) * 0.49;
  else if (pct >= 65) percentile = 97.0 + ((pct - 65) / 20) * 2.5;
  else if (pct >= 45) percentile = 90.0 + ((pct - 45) / 20) * 7.0;
  else if (pct >= 25) percentile = 72.0 + ((pct - 25) / 20) * 18.0;
  else percentile = (pct / 25) * 72.0;

  return Math.min(99.99, Math.max(0, percentile)).toFixed(2);
}
