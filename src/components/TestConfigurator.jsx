import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckSquare,
  Clock,
  Flame,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Square,
} from 'lucide-react';
import { CHAPTER_CATALOG, SUBJECTS } from '../data/questionBank';
import { buildTestPaper, getAvailabilityMap } from '../utils/examEngine';

export default function TestConfigurator({
  user,
  allQuestions,
  onBack,
  onResetChapterHistory,
  onLaunchExam,
}) {
  const [examLevel, setExamLevel] = useState('Main'); // 'Main' | 'Advanced'

  // Start with all chapters selected by default so user can toggle freely
  const [selectedChapters, setSelectedChapters] = useState(() => {
    const init = {};
    for (const s of SUBJECTS) {
      init[s] = (CHAPTER_CATALOG[s] || []).map((c) => c.name);
    }
    return init;
  });

  const [questionsPerSubject, setQuestionsPerSubject] = useState({
    Physics: 5,
    Chemistry: 5,
    Mathematics: 5,
  });

  const [durationMode, setDurationMode] = useState('auto'); // 'auto' | 'custom'
  const [customMinutes, setCustomMinutes] = useState(45);
  const [allowAttemptedFallback, setAllowAttemptedFallback] = useState(false);

  const availabilityMap = useMemo(
    () => getAvailabilityMap(allQuestions, examLevel, user.attemptedQuestionIds || []),
    [allQuestions, examLevel, user.attemptedQuestionIds]
  );

  const toggleChapter = (subject, chapterName) => {
    setSelectedChapters((prev) => {
      const current = prev[subject] || [];
      const exists = current.includes(chapterName);
      return {
        ...prev,
        [subject]: exists
          ? current.filter((c) => c !== chapterName)
          : [...current, chapterName],
      };
    });
  };

  const selectAllSubject = (subject) => {
    setSelectedChapters((prev) => ({
      ...prev,
      [subject]: (CHAPTER_CATALOG[subject] || []).map((c) => c.name),
    }));
  };

  const clearSubject = (subject) => {
    setSelectedChapters((prev) => ({
      ...prev,
      [subject]: [],
    }));
  };

  const skipExhaustedChapters = () => {
    setSelectedChapters((prev) => {
      const next = {};
      for (const s of SUBJECTS) {
        next[s] = (prev[s] || []).filter(
          (chName) => (availabilityMap[s]?.[chName]?.unattempted || 0) > 0
        );
      }
      return next;
    });
  };

  // Compute live preview of how many unattempted questions match selection
  const subjectStats = useMemo(() => {
    const out = {};
    for (const s of SUBJECTS) {
      const chosen = selectedChapters[s] || [];
      let unattempted = 0;
      let total = 0;
      for (const ch of chosen) {
        const counts = availabilityMap[s]?.[ch] || { unattempted: 0, total: 0 };
        unattempted += counts.unattempted;
        total += counts.total;
      }
      out[s] = { chosenCount: chosen.length, unattempted, total };
    }
    return out;
  }, [selectedChapters, availabilityMap]);

  const activeSubjects = SUBJECTS.filter((s) => (selectedChapters[s] || []).length > 0);

  const previewPaper = useMemo(
    () =>
      buildTestPaper({
        allQuestions,
        examLevel,
        selectedChaptersBySubject: selectedChapters,
        questionsPerSubject,
        attemptedIds: user.attemptedQuestionIds || [],
        allowAttemptedFallback,
      }),
    [
      allQuestions,
      examLevel,
      selectedChapters,
      questionsPerSubject,
      user.attemptedQuestionIds,
      allowAttemptedFallback,
    ]
  );

  // Standard JEE time: ~2.4 min per Main question, ~3.3 min per Advanced question
  const autoDurationMinutes = Math.max(
    5,
    Math.round(previewPaper.flatQuestions.length * (examLevel === 'Main' ? 2.4 : 3.5))
  );
  const effectiveDurationMinutes =
    durationMode === 'auto' ? autoDurationMinutes : Math.max(1, Number(customMinutes) || 15);

  const handleStartTest = () => {
    if (previewPaper.flatQuestions.length === 0) return;
    onLaunchExam({
      examLevel,
      paper: previewPaper,
      durationSeconds: effectiveDurationMinutes * 60,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Custom Mock Test Configurator
              </h1>
              <p className="text-xs text-slate-500">
                Strict anti-repetition active — previously solved questions are excluded automatically.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartTest}
            disabled={previewPaper.flatQuestions.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold shadow-sm transition"
          >
            <Play className="w-4 h-4" />
            Start Test ({previewPaper.flatQuestions.length} Qs)
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Step 1: Exam Level & Test Parameters */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Exam Mode Selector */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
              <Flame className="w-4 h-4 text-indigo-600" />
              1. Exam Difficulty &amp; Marking Mode
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setExamLevel('Main')}
                className={`text-left p-4 rounded-xl border-2 transition ${
                  examLevel === 'Main'
                    ? 'border-blue-600 bg-blue-50/60'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-extrabold text-slate-900">JEE Main Mode</span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                    +4 / -1
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Official NTA pattern: Single-Choice MCQs and Numerical Value questions with standard speed &amp; accuracy focus.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setExamLevel('Advanced')}
                className={`text-left p-4 rounded-xl border-2 transition ${
                  examLevel === 'Advanced'
                    ? 'border-purple-600 bg-purple-50/60'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-extrabold text-slate-900">JEE Advanced Mode</span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                    Partial + Matrix
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Multi-concept hard problems: Multiple-Correct (partial marking +4/-2), Numerical/Integer, and Matrix-Match grids.
                </p>
              </button>
            </div>
          </div>

          {/* Duration & Anti-Repetition Controls */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              2. Timer &amp; Pool Settings
            </h2>

            <div>
              <div className="flex gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => setDurationMode('auto')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    durationMode === 'auto'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Standard JEE Time
                </button>
                <button
                  type="button"
                  onClick={() => setDurationMode('custom')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    durationMode === 'custom'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Custom Minutes
                </button>
              </div>

              {durationMode === 'auto' ? (
                <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between">
                  <span>Auto-calculated duration</span>
                  <strong className="text-slate-900">{autoDurationMinutes} min</strong>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={300}
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(e.target.value)}
                    className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold"
                  />
                  <span className="text-xs text-slate-600">minutes total</span>
                </div>
              )}
            </div>

            <label className="flex items-start gap-2.5 pt-2 border-t border-slate-100 cursor-pointer">
              <input
                type="checkbox"
                checked={allowAttemptedFallback}
                onChange={(e) => setAllowAttemptedFallback(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-xs text-slate-600 leading-snug">
                Allow reusing previously attempted questions if selected chapters run out of fresh questions.
              </span>
            </label>
          </div>
        </section>

        {/* Warnings if pool is exhausted or fewer questions available */}
        {(previewPaper.warnings.length > 0 || previewPaper.exhaustedChapters.length > 0) && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold flex items-center gap-1.5 text-amber-800">
                <AlertTriangle className="w-4 h-4" />
                Question Pool Notice (Strict Anti-Repetition)
              </div>
              {previewPaper.exhaustedChapters.length > 0 && (
                <button
                  type="button"
                  onClick={skipExhaustedChapters}
                  className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] transition"
                >
                  Skip Exhausted Chapters
                </button>
              )}
            </div>
            {previewPaper.warnings.map((w, idx) => (
              <p key={idx}>• {w}</p>
            ))}
            {previewPaper.exhaustedChapters.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <p className="font-semibold">
                  You have attempted all JEE {examLevel} questions in the following selected chapter(s). Skip them or reset chapter history:
                </p>
                <div className="flex flex-wrap gap-2">
                  {previewPaper.exhaustedChapters.map((entry) => {
                    const [subj, ...rest] = entry.split(': ');
                    const chName = rest.join(': ');
                    return (
                      <div
                        key={entry}
                        className="inline-flex items-center gap-2 bg-white border border-amber-300 rounded-lg px-2.5 py-1"
                      >
                        <span className="font-semibold text-amber-950">{entry}</span>
                        {onResetChapterHistory && (
                          <button
                            type="button"
                            onClick={() => onResetChapterHistory(subj, chName, examLevel)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 hover:text-indigo-900 underline"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Reset Chapter
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Granular Chapter & Questions-Per-Subject Selection */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SUBJECTS.map((subject) => {
            const chapters = CHAPTER_CATALOG[subject] || [];
            const chosen = selectedChapters[subject] || [];
            const stats = subjectStats[subject];

            return (
              <div
                key={subject}
                className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden"
              >
                <div className="p-4 border-b border-slate-200 bg-slate-50/80">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-indigo-600" />
                      {subject}
                    </h3>
                    <span className="text-xs font-semibold text-slate-500">
                      {stats.unattempted} fresh / {stats.total} total
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => selectAllSubject(subject)}
                        className="text-[11px] font-semibold px-2 py-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-700"
                      >
                        Select All
                      </button>
                      <button
                        type="button"
                        onClick={() => clearSubject(subject)}
                        className="text-[11px] font-semibold px-2 py-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-700"
                      >
                        Clear
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-slate-400" />
                      <label className="text-[11px] font-semibold text-slate-600">
                        Qs:
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        disabled={chosen.length === 0}
                        value={questionsPerSubject[subject]}
                        onChange={(e) =>
                          setQuestionsPerSubject((prev) => ({
                            ...prev,
                            [subject]: Math.max(1, Math.min(100, Number(e.target.value) || 1)),
                          }))
                        }
                        className="w-14 px-2 py-1 text-xs font-bold rounded border border-slate-300 text-center disabled:bg-slate-100"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 space-y-1.5 max-h-[420px] overflow-y-auto">
                  {chapters.map((ch) => {
                    const isChecked = chosen.includes(ch.name);
                    const counts = availabilityMap[subject]?.[ch.name] || {
                      unattempted: 0,
                      total: 0,
                    };

                    return (
                      <div
                        key={ch.name}
                        className={`w-full px-3 py-2.5 rounded-lg border text-xs transition flex items-start justify-between gap-2 ${
                          isChecked
                            ? 'bg-indigo-50/70 border-indigo-200 text-slate-900'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleChapter(subject, ch.name)}
                          className="flex items-start gap-2 text-left flex-1"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <div className="font-semibold leading-snug">{ch.name}</div>
                            <span className="text-[10px] text-slate-400 font-medium">
                              Class {ch.classLevel}
                            </span>
                          </div>
                        </button>

                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                              counts.unattempted > 0
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            Unattempted: {counts.unattempted} / Total: {counts.total}
                          </span>
                          {counts.unattempted === 0 && counts.total > 0 && onResetChapterHistory && (
                            <button
                              type="button"
                              onClick={() => onResetChapterHistory(subject, ch.name, examLevel)}
                              className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-800"
                            >
                              <RotateCcw className="w-2.5 h-2.5" />
                              Reset Chapter
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

        {/* Bottom Summary Launch Bar */}
        <div className="bg-slate-900 text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <div className="text-sm">
              <span className="font-bold">
                JEE {examLevel} Mock Paper Ready:
              </span>{' '}
              <span className="text-slate-300">
                {previewPaper.flatQuestions.length} verified questions across{' '}
                {activeSubjects.length > 0 ? activeSubjects.join(', ') : 'no subjects'} •{' '}
                {effectiveDurationMinutes} minutes
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartTest}
            disabled={previewPaper.flatQuestions.length === 0}
            className="px-6 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold text-sm transition flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            Enter NTA Exam Hall
          </button>
        </div>
      </main>
    </div>
  );
}
