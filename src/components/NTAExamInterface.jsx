import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Send,
  User as UserIcon,
  AlertTriangle,
} from 'lucide-react';
import MathText from './MathRenderer';
import {
  estimatePercentile,
  evaluateQuestion,
  getQuestionMarkingScheme,
  isResponseAttempted,
} from '../utils/examEngine';
import { SUBJECTS } from '../data/questionBank';

function formatClock(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

const TYPE_BADGES = {
  SCQ: 'Single Choice MCQ',
  MCQ: 'One or More Correct (MCQ)',
  NUMERICAL: 'Numerical Value',
  MATRIX: 'Matrix-Match Grid',
};

export default function NTAExamInterface({
  user,
  examConfig,
  onCompleteTest,
}) {
  const { examLevel, paper, durationSeconds } = examConfig;
  const { questionsBySubject, flatQuestions } = paper;

  const activeSubjects = useMemo(
    () => SUBJECTS.filter((s) => (questionsBySubject[s] || []).length > 0),
    [questionsBySubject]
  );

  const [activeSubject, setActiveSubject] = useState(activeSubjects[0]);
  const [questionIndexInSubject, setQuestionIndexInSubject] = useState(0);

  const currentList = questionsBySubject[activeSubject] || [];
  const currentQuestion = currentList[questionIndexInSubject] || flatQuestions[0];

  // State maps keyed by question.id
  const [responses, setResponses] = useState({});
  const [visitedIds, setVisitedIds] = useState(() =>
    currentQuestion ? { [currentQuestion.id]: true } : {}
  );
  const [markedIds, setMarkedIds] = useState({});
  const [timeSpent, setTimeSpent] = useState({});

  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const hasSubmittedRef = useRef(false);
  const currentQIdRef = useRef(currentQuestion?.id);
  currentQIdRef.current = currentQuestion?.id;

  // Mark current question as visited whenever navigated to
  useEffect(() => {
    if (currentQuestion?.id) {
      setVisitedIds((prev) =>
        prev[currentQuestion.id] ? prev : { ...prev, [currentQuestion.id]: true }
      );
    }
  }, [currentQuestion?.id]);

  // Compute full test result & call parent handler
  const finalizeAndSubmit = useCallback(
    (autoSubmitted = false) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      let totalScore = 0;
      let maxScore = 0;
      let positiveMarks = 0;
      let negativeMarks = 0;
      let correctCount = 0;
      let partialCount = 0;
      let incorrectCount = 0;
      let unattemptedCount = 0;

      const subjectBreakdown = {};
      const chapterBreakdown = {};
      const questionResults = [];

      for (const q of flatQuestions) {
        const resp = responses[q.id] ?? null;
        const evalRes = evaluateQuestion(q, resp);
        const qTime = timeSpent[q.id] || 0;

        totalScore += evalRes.marksAwarded;
        maxScore += evalRes.maxMarks;
        if (evalRes.marksAwarded > 0) positiveMarks += evalRes.marksAwarded;
        if (evalRes.marksAwarded < 0) negativeMarks += Math.abs(evalRes.marksAwarded);

        if (evalRes.status === 'correct') correctCount += 1;
        else if (evalRes.status === 'partial') partialCount += 1;
        else if (evalRes.status === 'incorrect') incorrectCount += 1;
        else unattemptedCount += 1;

        if (!subjectBreakdown[q.subject]) {
          subjectBreakdown[q.subject] = {
            score: 0,
            maxScore: 0,
            correct: 0,
            partial: 0,
            incorrect: 0,
            unattempted: 0,
            timeSeconds: 0,
          };
        }
        const sb = subjectBreakdown[q.subject];
        sb.score += evalRes.marksAwarded;
        sb.maxScore += evalRes.maxMarks;
        sb[evalRes.status] += 1;
        sb.timeSeconds += qTime;

        const chKey = `${q.subject}::${q.chapter}`;
        if (!chapterBreakdown[chKey]) {
          chapterBreakdown[chKey] = {
            subject: q.subject,
            chapter: q.chapter,
            score: 0,
            maxScore: 0,
            correct: 0,
            partial: 0,
            incorrect: 0,
            unattempted: 0,
          };
        }
        const cb = chapterBreakdown[chKey];
        cb.score += evalRes.marksAwarded;
        cb.maxScore += evalRes.maxMarks;
        cb[evalRes.status] += 1;

        questionResults.push({
          question: q,
          userResponse: resp,
          status: evalRes.status,
          marksAwarded: evalRes.marksAwarded,
          maxMarks: evalRes.maxMarks,
          markedForReview: Boolean(markedIds[q.id]),
          timeSeconds: qTime,
        });
      }

      const attemptedTotal = correctCount + partialCount + incorrectCount;
      const accuracy =
        attemptedTotal > 0 ? Math.round((correctCount / attemptedTotal) * 100) : 0;

      const testRecord = {
        id: `TEST-${Date.now()}`,
        completedAt: new Date().toISOString(),
        examLevel,
        autoSubmitted,
        subjects: activeSubjects,
        durationSeconds,
        timeTakenSeconds: Math.max(0, durationSeconds - secondsLeft),
        totalScore,
        maxScore,
        positiveMarks,
        negativeMarks,
        correctCount,
        partialCount,
        incorrectCount,
        unattemptedCount,
        accuracy,
        percentile: estimatePercentile(totalScore, maxScore),
        subjectBreakdown,
        chapterBreakdown: Object.values(chapterBreakdown),
        questionResults,
      };

      const newlyAttemptedIds = flatQuestions
        .filter((q) => isResponseAttempted(q, responses[q.id]))
        .map((q) => q.id);

      onCompleteTest(testRecord, newlyAttemptedIds);
    },
    [
      flatQuestions,
      responses,
      timeSpent,
      markedIds,
      examLevel,
      activeSubjects,
      durationSeconds,
      secondsLeft,
      onCompleteTest,
    ]
  );

  // Countdown + per-question time tracker
  useEffect(() => {
    const timer = setInterval(() => {
      const activeId = currentQIdRef.current;
      if (activeId) {
        setTimeSpent((prev) => ({ ...prev, [activeId]: (prev[activeId] || 0) + 1 }));
      }

      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-submit when timer reaches 00:00
  useEffect(() => {
    if (secondsLeft === 0 && !hasSubmittedRef.current) {
      finalizeAndSubmit(true);
    }
  }, [secondsLeft, finalizeAndSubmit]);

  // NTA 5-state classification for palette button
  const getQuestionPaletteState = (q) => {
    const answered = isResponseAttempted(q, responses[q.id]);
    const marked = Boolean(markedIds[q.id]);
    const visited = Boolean(visitedIds[q.id]);

    if (answered && marked) return 'answered_marked';
    if (marked) return 'marked';
    if (answered) return 'answered';
    if (visited) return 'not_answered';
    return 'not_visited';
  };

  // Summary counts across entire exam
  const paletteCounts = useMemo(() => {
    const counts = {
      not_visited: 0,
      not_answered: 0,
      answered: 0,
      marked: 0,
      answered_marked: 0,
    };
    for (const q of flatQuestions) {
      counts[getQuestionPaletteState(q)] += 1;
    }
    return counts;
  }, [flatQuestions, responses, markedIds, visitedIds]);

  const moveToNextQuestion = () => {
    if (questionIndexInSubject < currentList.length - 1) {
      setQuestionIndexInSubject((idx) => idx + 1);
      return;
    }
    const subjIdx = activeSubjects.indexOf(activeSubject);
    if (subjIdx < activeSubjects.length - 1) {
      setActiveSubject(activeSubjects[subjIdx + 1]);
      setQuestionIndexInSubject(0);
    }
  };

  const moveToPrevQuestion = () => {
    if (questionIndexInSubject > 0) {
      setQuestionIndexInSubject((idx) => idx - 1);
      return;
    }
    const subjIdx = activeSubjects.indexOf(activeSubject);
    if (subjIdx > 0) {
      const prevSubj = activeSubjects[subjIdx - 1];
      setActiveSubject(prevSubj);
      setQuestionIndexInSubject((questionsBySubject[prevSubj] || []).length - 1);
    }
  };

  // Response update handlers
  const handleSelectSCQ = (optIdx) => {
    setResponses((prev) => ({ ...prev, [currentQuestion.id]: optIdx }));
  };

  const handleToggleMCQ = (optIdx) => {
    setResponses((prev) => {
      const curr = Array.isArray(prev[currentQuestion.id]) ? prev[currentQuestion.id] : [];
      const next = curr.includes(optIdx)
        ? curr.filter((i) => i !== optIdx)
        : [...curr, optIdx].sort((a, b) => a - b);
      return { ...prev, [currentQuestion.id]: next };
    });
  };

  const handleNumericalChange = (val) => {
    setResponses((prev) => ({ ...prev, [currentQuestion.id]: val }));
  };

  const handleKeypadPress = (key) => {
    const curr = String(responses[currentQuestion.id] ?? '');
    if (key === 'CLEAR') {
      handleNumericalChange('');
    } else if (key === 'BACK') {
      handleNumericalChange(curr.slice(0, -1));
    } else if (key === '-') {
      if (curr.startsWith('-')) handleNumericalChange(curr.slice(1));
      else handleNumericalChange('-' + curr);
    } else if (key === '.') {
      if (!curr.includes('.')) handleNumericalChange(curr ? curr + '.' : '0.');
    } else {
      handleNumericalChange(curr + key);
    }
  };

  const handleToggleMatrix = (rowLetter, colLetter) => {
    setResponses((prev) => {
      const currentObj =
        prev[currentQuestion.id] && typeof prev[currentQuestion.id] === 'object'
          ? prev[currentQuestion.id]
          : {};
      const rowArr = Array.isArray(currentObj[rowLetter]) ? currentObj[rowLetter] : [];
      const nextRow = rowArr.includes(colLetter)
        ? rowArr.filter((c) => c !== colLetter)
        : [...rowArr, colLetter].sort();
      return {
        ...prev,
        [currentQuestion.id]: {
          ...currentObj,
          [rowLetter]: nextRow,
        },
      };
    });
  };

  const handleSaveAndNext = () => {
    setMarkedIds((prev) => ({ ...prev, [currentQuestion.id]: false }));
    moveToNextQuestion();
  };

  const handleMarkForReviewAndNext = () => {
    setMarkedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    moveToNextQuestion();
  };

  const handleClearResponse = () => {
    setResponses((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
    setMarkedIds((prev) => ({ ...prev, [currentQuestion.id]: false }));
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center">
          <p className="text-slate-700 font-semibold">No valid questions loaded.</p>
        </div>
      </div>
    );
  }

  const marking = getQuestionMarkingScheme(currentQuestion);
  const isUrgent = secondsLeft <= 300;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 select-none">
      {/* Official NTA Top Header */}
      <header className="bg-[#1e3a5f] text-white px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow">
        <div className="flex items-center gap-3">
          <div className="px-2.5 py-1 rounded bg-white/10 border border-white/20 text-xs font-extrabold tracking-wide">
            NTA CBT
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold leading-tight">
              JEE {examLevel} Mock Examination
            </h1>
            <p className="text-[11px] text-sky-200">
              {flatQuestions.length} Questions • {activeSubjects.join(' / ')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg text-xs">
            <UserIcon className="w-3.5 h-3.5 text-sky-200" />
            <span className="font-semibold">{user.username}</span>
          </div>

          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-mono text-sm font-bold border ${
              isUrgent
                ? 'bg-rose-600 border-rose-400 text-white animate-pulse'
                : 'bg-slate-900/60 border-slate-500/40 text-amber-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Time Left: {formatClock(secondsLeft)}</span>
          </div>
        </div>
      </header>

      {/* Subject Switcher Tabs */}
      <div className="bg-white border-b border-slate-300 px-4 sm:px-6 flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1 py-2">
          {activeSubjects.map((subj) => {
            const isActive = subj === activeSubject;
            const count = (questionsBySubject[subj] || []).length;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => {
                  setActiveSubject(subj);
                  setQuestionIndexInSubject(0);
                }}
                className={`px-4 py-1.5 rounded-md text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1e3a5f] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {subj} ({count})
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span>{marking.ruleText}</span>
        </div>
      </div>

      {/* Main Split Body: Question Canvas (Left) + NTA Palette (Right) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-[1600px] w-full mx-auto">
        {/* Left: Question Area */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col bg-white border-r border-slate-300">
          {/* Question Sub-header */}
          <div className="px-5 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-sm font-extrabold text-slate-900">
                Question No. {questionIndexInSubject + 1}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                {TYPE_BADGES[currentQuestion.type]}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {currentQuestion.chapter}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                Marks: {marking.label}
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                ID: {currentQuestion.id}
              </span>
            </div>
          </div>

          {/* Question Stem & Options */}
          <div className="flex-1 p-5 sm:p-8 overflow-y-auto select-text space-y-6">
            <div className="text-base sm:text-[17px] text-slate-900 leading-relaxed font-medium">
              <MathText text={currentQuestion.question} />
            </div>

            {/* SCQ Options */}
            {currentQuestion.type === 'SCQ' && (
              <div className="space-y-3 pt-2">
                {currentQuestion.options.map((opt, idx) => {
                  const selected = responses[currentQuestion.id] === idx;
                  const label = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectSCQ(idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3.5 ${
                        selected
                          ? 'border-[#1e3a5f] bg-sky-50/70'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 border ${
                          selected
                            ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                            : 'bg-slate-50 text-slate-700 border-slate-300'
                        }`}
                      >
                        {label}
                      </span>
                      <span className="text-sm sm:text-base text-slate-800 pt-0.5">
                        <MathText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* MCQ (Multiple Correct) Options */}
            {currentQuestion.type === 'MCQ' && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-lg px-3 py-1.5 inline-block">
                  Select one or more correct options
                </p>
                {currentQuestion.options.map((opt, idx) => {
                  const chosen = Array.isArray(responses[currentQuestion.id])
                    ? responses[currentQuestion.id]
                    : [];
                  const selected = chosen.includes(idx);
                  const label = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleMCQ(idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3.5 ${
                        selected
                          ? 'border-purple-600 bg-purple-50/60'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 border ${
                          selected
                            ? 'bg-purple-600 text-white border-purple-600'
                            : 'bg-slate-50 text-slate-700 border-slate-300'
                        }`}
                      >
                        {label}
                      </span>
                      <span className="text-sm sm:text-base text-slate-800 pt-0.5">
                        <MathText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* NUMERICAL Input + Virtual NTA Keypad */}
            {currentQuestion.type === 'NUMERICAL' && (
              <div className="max-w-sm space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Enter Numerical Value
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={responses[currentQuestion.id] ?? ''}
                  onChange={(e) => handleNumericalChange(e.target.value)}
                  placeholder="Type answer (e.g. 8 or 6.98)"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-[#1e3a5f] focus:outline-none text-lg font-mono font-bold text-slate-900"
                />

                {/* NTA Virtual Numeric Keypad */}
                <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 grid grid-cols-3 gap-2">
                  {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-'].map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleKeypadPress(k)}
                      className="py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 font-mono font-bold text-sm text-slate-800 shadow-sm active:scale-95 transition"
                    >
                      {k}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleKeypadPress('BACK')}
                    className="col-span-2 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 font-semibold text-xs text-amber-900"
                  >
                    Backspace
                  </button>
                  <button
                    type="button"
                    onClick={() => handleKeypadPress('CLEAR')}
                    className="py-2 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-300 font-semibold text-xs text-rose-800"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            {/* MATRIX-MATCH Grid */}
            {currentQuestion.type === 'MATRIX' && (
              <div className="space-y-4 pt-2">
                <div className="grid md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Column I
                    </div>
                    {currentQuestion.matrixRows.map((row, idx) => (
                      <div key={idx} className="text-slate-800 font-medium">
                        <MathText text={row} />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Column II
                    </div>
                    {currentQuestion.matrixCols.map((col, idx) => (
                      <div key={idx} className="text-slate-800 font-medium">
                        <MathText text={col} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Checkbox Matrix */}
                <div className="overflow-x-auto">
                  <table className="border-collapse border border-slate-300 text-sm">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700">
                          Row \ Col
                        </th>
                        {['p', 'q', 'r', 's'].map((colLetter) => (
                          <th
                            key={colLetter}
                            className="border border-slate-300 px-5 py-2 text-xs font-extrabold text-slate-800"
                          >
                            {colLetter}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {['A', 'B', 'C', 'D'].map((rowLetter) => {
                        const rowResp = responses[currentQuestion.id]?.[rowLetter] || [];
                        return (
                          <tr key={rowLetter} className="bg-white">
                            <td className="border border-slate-300 px-4 py-2.5 font-extrabold text-slate-800 text-center bg-slate-50">
                              {rowLetter}
                            </td>
                            {['p', 'q', 'r', 's'].map((colLetter) => {
                              const checked = rowResp.includes(colLetter);
                              return (
                                <td
                                  key={colLetter}
                                  className="border border-slate-300 p-0 text-center"
                                >
                                  <button
                                    type="button"
                                    onClick={() => handleToggleMatrix(rowLetter, colLetter)}
                                    className={`w-full h-full px-5 py-2.5 flex items-center justify-center transition ${
                                      checked ? 'bg-indigo-100' : 'hover:bg-slate-50'
                                    }`}
                                  >
                                    <span
                                      className={`w-5 h-5 rounded border flex items-center justify-center text-xs font-bold ${
                                        checked
                                          ? 'bg-indigo-600 border-indigo-600 text-white'
                                          : 'border-slate-400 bg-white'
                                      }`}
                                    >
                                      {checked ? '✓' : ''}
                                    </span>
                                  </button>
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Bottom NTA Action Bar */}
          <div className="px-4 sm:px-6 py-3.5 border-t border-slate-300 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveAndNext}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm flex items-center gap-1.5 transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                Save &amp; Next
              </button>

              <button
                type="button"
                onClick={handleMarkForReviewAndNext}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-bold shadow-sm flex items-center gap-1.5 transition"
              >
                <Bookmark className="w-4 h-4" />
                Mark for Review &amp; Next
              </button>

              <button
                type="button"
                onClick={handleClearResponse}
                className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
              >
                <Eraser className="w-4 h-4" />
                Clear Response
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={moveToPrevQuestion}
                className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={moveToNextQuestion}
                className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold flex items-center gap-1"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Official NTA Question Palette */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-slate-50 flex flex-col justify-between p-4 sm:p-5">
          <div className="space-y-5">
            {/* NTA Status Legend */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-2.5 text-xs">
              <div className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                Question Status Legend
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-slate-200 border border-slate-300 text-slate-700 font-bold flex items-center justify-center text-[11px]">
                    {paletteCounts.not_visited}
                  </span>
                  <span className="text-slate-600">Not Visited</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-rose-600 text-white font-bold flex items-center justify-center text-[11px]">
                    {paletteCounts.not_answered}
                  </span>
                  <span className="text-slate-600">Not Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-emerald-600 text-white font-bold flex items-center justify-center text-[11px]">
                    {paletteCounts.answered}
                  </span>
                  <span className="text-slate-600">Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-purple-600 text-white font-bold flex items-center justify-center text-[11px]">
                    {paletteCounts.marked}
                  </span>
                  <span className="text-slate-600">Marked Review</span>
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <span className="relative w-6 h-6 rounded bg-purple-600 text-white font-bold flex items-center justify-center text-[11px]">
                    {paletteCounts.answered_marked}
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white absolute -bottom-0.5 -right-0.5" />
                  </span>
                  <span className="text-slate-600">
                    Answered &amp; Marked for Review
                  </span>
                </div>
              </div>
            </div>

            {/* Active Subject Question Grid */}
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3">
                {activeSubject} Palette
              </div>
              <div className="grid grid-cols-5 gap-2">
                {currentList.map((q, idx) => {
                  const state = getQuestionPaletteState(q);
                  const isCurrent = idx === questionIndexInSubject;

                  let styleClass =
                    'bg-slate-200 text-slate-800 border border-slate-300 hover:bg-slate-300';
                  if (state === 'not_answered') {
                    styleClass = 'bg-rose-600 text-white border border-rose-700';
                  } else if (state === 'answered') {
                    styleClass = 'bg-emerald-600 text-white border border-emerald-700';
                  } else if (state === 'marked' || state === 'answered_marked') {
                    styleClass = 'bg-purple-600 text-white border border-purple-700';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQuestionIndexInSubject(idx)}
                      className={`relative h-10 rounded-lg font-bold text-xs transition flex items-center justify-center ${styleClass} ${
                        isCurrent ? 'ring-2 ring-offset-2 ring-slate-900' : ''
                      }`}
                    >
                      {idx + 1}
                      {state === 'answered_marked' && (
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white absolute -bottom-0.5 -right-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Submit Test Button */}
          <div className="mt-6 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="w-full py-3 rounded-xl bg-[#1e3a5f] hover:bg-slate-900 text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Submit Test
            </button>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Confirm Test Submission
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Once submitted, your answers will be graded and saved to your profile.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Questions</span>
                <strong className="text-slate-900">{flatQuestions.length}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-700 font-medium">Answered</span>
                <strong className="text-emerald-700">
                  {paletteCounts.answered + paletteCounts.answered_marked}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-700 font-medium">Marked for Review (no answer)</span>
                <strong className="text-purple-700">{paletteCounts.marked}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-rose-700 font-medium">Not Answered</span>
                <strong className="text-rose-700">{paletteCounts.not_answered}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Not Visited</span>
                <strong className="text-slate-700">{paletteCounts.not_visited}</strong>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50"
              >
                Resume Exam
              </button>
              <button
                type="button"
                onClick={() => finalizeAndSubmit(false)}
                className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
              >
                Yes, Submit Final
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
