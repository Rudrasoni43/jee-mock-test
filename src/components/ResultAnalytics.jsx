import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Filter,
  MinusCircle,
  Play,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import MathText from './MathRenderer';

function formatUserResponse(q, resp) {
  if (resp === null || resp === undefined) return 'Unattempted';
  if (q.type === 'SCQ') {
    if (!Number.isInteger(resp)) return 'Unattempted';
    return `Option ${String.fromCharCode(65 + resp)}`;
  }
  if (q.type === 'MCQ') {
    if (!Array.isArray(resp) || resp.length === 0) return 'Unattempted';
    return resp.map((i) => String.fromCharCode(65 + i)).join(', ');
  }
  if (q.type === 'NUMERICAL') {
    return String(resp).trim() === '' ? 'Unattempted' : String(resp);
  }
  if (q.type === 'MATRIX') {
    if (typeof resp !== 'object') return 'Unattempted';
    const parts = Object.entries(resp)
      .filter(([, cols]) => Array.isArray(cols) && cols.length > 0)
      .map(([row, cols]) => `${row} → ${cols.join(',')}`);
    return parts.length > 0 ? parts.join(' | ') : 'Unattempted';
  }
  return '—';
}

function formatCorrectAnswer(q) {
  if (q.type === 'SCQ') {
    return `Option ${String.fromCharCode(65 + q.correctAnswer)}`;
  }
  if (q.type === 'MCQ') {
    return q.correctAnswer.map((i) => String.fromCharCode(65 + i)).join(', ');
  }
  if (q.type === 'NUMERICAL') {
    return String(q.correctAnswer);
  }
  if (q.type === 'MATRIX') {
    return Object.entries(q.correctAnswer)
      .map(([row, cols]) => `${row} → ${cols.join(',')}`)
      .join(' | ');
  }
  return '';
}

function formatSeconds(sec) {
  const m = Math.floor((sec || 0) / 60);
  const s = (sec || 0) % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export default function ResultAnalytics({ testRecord, onBackToDashboard, onNewTest }) {
  const [filterMode, setFilterMode] = useState('ALL'); // ALL | INCORRECT | UNATTEMPTED | MARKED
  const [subjectFilter, setSubjectFilter] = useState('ALL');

  const filteredQuestions = useMemo(() => {
    return (testRecord.questionResults || []).filter((item) => {
      if (subjectFilter !== 'ALL' && item.question.subject !== subjectFilter) {
        return false;
      }
      if (filterMode === 'INCORRECT') return item.status === 'incorrect';
      if (filterMode === 'UNATTEMPTED') return item.status === 'unattempted';
      if (filterMode === 'MARKED') return item.markedForReview;
      return true;
    });
  }, [testRecord.questionResults, filterMode, subjectFilter]);

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      {/* Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold">
                JEE {testRecord.examLevel} — Detailed Scorecard &amp; Solutions
              </h1>
              <p className="text-xs text-slate-400">
                Completed {new Date(testRecord.completedAt).toLocaleString()}
                {testRecord.autoSubmitted ? ' (Auto-submitted at 00:00)' : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={onNewTest}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" />
              Take Another Test
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Top Summary Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm col-span-2 lg:col-span-1">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-600" />
              Total Score
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {testRecord.totalScore}
              <span className="text-base font-medium text-slate-400">
                {' '}/ {testRecord.maxScore}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Est. Percentile
            </div>
            <div className="text-2xl font-extrabold text-indigo-700 tabular-nums">
              {testRecord.percentile}%ile
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Accuracy: <strong className="text-slate-800">{testRecord.accuracy}%</strong>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
              Positive Marks
            </div>
            <div className="text-2xl font-extrabold text-emerald-600 tabular-nums">
              +{testRecord.positiveMarks}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {testRecord.correctCount} full{testRecord.partialCount ? `, ${testRecord.partialCount} partial` : ''}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-1">
              Negative Marks Lost
            </div>
            <div className="text-2xl font-extrabold text-rose-600 tabular-nums">
              -{testRecord.negativeMarks}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {testRecord.incorrectCount} incorrect
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-sky-600" />
              Time Taken
            </div>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {formatSeconds(testRecord.timeTakenSeconds)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {testRecord.unattemptedCount} unattempted
            </div>
          </div>
        </section>

        {/* Subject-wise & Chapter-wise Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 font-bold text-sm text-slate-900">
              Subject-wise Breakdown
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase">
                    <th className="py-2.5 px-4">Subject</th>
                    <th className="py-2.5 px-3">Score</th>
                    <th className="py-2.5 px-3 text-emerald-700">Correct</th>
                    <th className="py-2.5 px-3 text-rose-700">Wrong</th>
                    <th className="py-2.5 px-3">Skipped</th>
                    <th className="py-2.5 px-4">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.entries(testRecord.subjectBreakdown || {}).map(([subj, sb]) => (
                    <tr key={subj}>
                      <td className="py-3 px-4 font-bold text-slate-900">{subj}</td>
                      <td className="py-3 px-3 font-bold text-slate-900 tabular-nums">
                        {sb.score}/{sb.maxScore}
                      </td>
                      <td className="py-3 px-3 font-semibold text-emerald-700">
                        {sb.correct}{sb.partial ? ` (+${sb.partial}p)` : ''}
                      </td>
                      <td className="py-3 px-3 font-semibold text-rose-600">{sb.incorrect}</td>
                      <td className="py-3 px-3 text-slate-500">{sb.unattempted}</td>
                      <td className="py-3 px-4 font-mono text-slate-600">
                        {formatSeconds(sb.timeSeconds)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chapter-wise Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 font-bold text-sm text-slate-900">
              Chapter-wise Performance
            </div>
            <div className="max-h-64 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-white border-b border-slate-200 text-slate-500 uppercase">
                  <tr>
                    <th className="py-2.5 px-4">Chapter</th>
                    <th className="py-2.5 px-3">Score</th>
                    <th className="py-2.5 px-3">✓ / ✗ / –</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(testRecord.chapterBreakdown || []).map((cb, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-4">
                        <div className="font-semibold text-slate-800">{cb.chapter}</div>
                        <div className="text-[10px] text-slate-400">{cb.subject}</div>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900 tabular-nums">
                        {cb.score}/{cb.maxScore}
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        <span className="text-emerald-700">{cb.correct}</span> /{' '}
                        <span className="text-rose-600">{cb.incorrect}</span> /{' '}
                        <span className="text-slate-500">{cb.unattempted}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Filter Bar & Question-by-Question Review */}
        <section className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5 mr-1">
                <Filter className="w-3.5 h-3.5" />
                Filter:
              </span>
              {[
                { key: 'ALL', label: `All (${testRecord.questionResults.length})` },
                { key: 'INCORRECT', label: `Incorrect (${testRecord.incorrectCount})` },
                { key: 'UNATTEMPTED', label: `Unattempted (${testRecord.unattemptedCount})` },
                {
                  key: 'MARKED',
                  label: `Marked for Review (${
                    testRecord.questionResults.filter((r) => r.markedForReview).length
                  })`,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterMode(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    filterMode === tab.key
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="ALL">All Subjects</option>
              {(testRecord.subjects || []).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No questions match this filter.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((item, idx) => {
                const { question: q, userResponse, status, marksAwarded, maxMarks, markedForReview, timeSeconds } = item;

                const statusConfig = {
                  correct: {
                    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
                    icon: CheckCircle2,
                    text: `Correct (+${marksAwarded})`,
                  },
                  partial: {
                    badge: 'bg-sky-100 text-sky-800 border-sky-200',
                    icon: CheckCircle2,
                    text: `Partial (+${marksAwarded}/${maxMarks})`,
                  },
                  incorrect: {
                    badge: 'bg-rose-100 text-rose-800 border-rose-200',
                    icon: XCircle,
                    text: `Incorrect (${marksAwarded})`,
                  },
                  unattempted: {
                    badge: 'bg-slate-100 text-slate-700 border-slate-200',
                    icon: MinusCircle,
                    text: 'Unattempted (0)',
                  },
                }[status];

                const StatusIcon = statusConfig.icon;

                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-extrabold text-slate-900">
                          Q{idx + 1} • {q.subject}
                        </span>
                        <span className="text-xs text-slate-500">• {q.chapter}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200/70 text-slate-700 font-semibold">
                          {q.sourceTag || q.type}
                        </span>
                        {markedForReview && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold">
                            Marked for Review
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono text-slate-500">
                          ⏱ {formatSeconds(timeSeconds)}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${statusConfig.badge}`}
                        >
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusConfig.text}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="text-sm sm:text-base text-slate-900 font-medium">
                        <MathText text={q.question} />
                      </div>

                      {/* Options display for SCQ/MCQ */}
                      {(q.type === 'SCQ' || q.type === 'MCQ') && (
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isCorrectOpt =
                              q.type === 'SCQ'
                                ? q.correctAnswer === oIdx
                                : q.correctAnswer.includes(oIdx);
                            const isUserOpt =
                              q.type === 'SCQ'
                                ? userResponse === oIdx
                                : Array.isArray(userResponse) && userResponse.includes(oIdx);

                            let boxStyle = 'border-slate-200 bg-white';
                            if (isCorrectOpt) boxStyle = 'border-emerald-500 bg-emerald-50/70';
                            else if (isUserOpt) boxStyle = 'border-rose-400 bg-rose-50/70';

                            return (
                              <div
                                key={oIdx}
                                className={`p-3 rounded-lg border text-xs sm:text-sm flex items-start gap-2.5 ${boxStyle}`}
                              >
                                <span className="font-extrabold text-slate-700">
                                  ({String.fromCharCode(65 + oIdx)})
                                </span>
                                <span className="text-slate-800">
                                  <MathText text={opt} />
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Answer Comparison Bar */}
                      <div className="grid sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                        <div>
                          <span className="text-slate-500 font-semibold">Your Answer: </span>
                          <strong
                            className={
                              status === 'correct'
                                ? 'text-emerald-700'
                                : status === 'incorrect'
                                ? 'text-rose-700'
                                : 'text-slate-800'
                            }
                          >
                            {formatUserResponse(q, userResponse)}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 font-semibold">Correct Answer: </span>
                          <strong className="text-emerald-700">
                            {formatCorrectAnswer(q)}
                          </strong>
                        </div>
                      </div>

                      {/* Detailed KaTeX Solution */}
                      <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-4 space-y-1.5">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                          Step-by-Step Solution
                        </div>
                        <div className="text-sm text-slate-800 leading-relaxed">
                          <MathText text={q.solution} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
