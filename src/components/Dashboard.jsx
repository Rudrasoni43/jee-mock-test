import React, { useRef, useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  Database,
  Download,
  Eye,
  FilePlus2,
  History,
  LogOut,
  Play,
  RotateCcw,
  ShieldAlert,
  Target,
  Upload,
} from 'lucide-react';
import { SUBJECTS } from '../data/questionBank';
import {
  computeUserStats,
  exportUserBackup,
  importUserBackup,
} from '../utils/storage';

const SUBJECT_ACCENT = {
  Physics: {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    bar: 'bg-sky-600',
  },
  Chemistry: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bar: 'bg-emerald-600',
  },
  Mathematics: {
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
    bar: 'bg-violet-600',
  },
};

export default function Dashboard({
  user,
  allQuestions,
  onStartConfigure,
  onReviewTest,
  onOpenQuestionManager,
  onResetAttempted,
  onUserRestored,
  onLogout,
}) {
  const stats = computeUserStats(user);
  const fileInputRef = useRef(null);
  const [banner, setBanner] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadBackup = () => {
    const data = exportUserBackup(user.username);
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `jee-mock-backup-${user.username}-${dateStamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBanner({
      type: 'success',
      text: 'Backup downloaded! Keep this .json file safe to restore your history on any browser.',
    });
  };

  const handleUploadBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importUserBackup(String(reader.result || ''));
      if (!res.ok) {
        setBanner({ type: 'error', text: res.error });
      } else {
        setBanner({
          type: 'success',
          text: `Restored progress for "${res.user.username}" (${res.user.testHistory.length} tests, ${res.user.attemptedQuestionIds.length} solved IDs).`,
        });
        onUserRestored(res.user);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmReset = () => {
    onResetAttempted();
    setConfirmReset(false);
    setBanner({
      type: 'success',
      text: 'Attempted question history cleared. All questions in the bank are now available again for practice.',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-extrabold text-sm shadow">
              JEE
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight leading-none">
                NTA / JEE Mock Test Studio
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Signed in as <span className="text-slate-200 font-semibold">{user.username}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenQuestionManager}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
            >
              <FilePlus2 className="w-4 h-4 text-indigo-400" />
              Question Bank ({allQuestions.length})
            </button>
            <button
              type="button"
              onClick={onStartConfigure}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow transition"
            >
              <Play className="w-4 h-4" />
              New Mock Test
            </button>
            <button
              type="button"
              onClick={onLogout}
              title="Sign Out"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-rose-600/20 hover:text-rose-200 text-slate-300 text-xs font-semibold border border-slate-700 transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {banner && (
          <div
            className={`p-3.5 rounded-xl border text-sm flex items-center justify-between gap-3 ${
              banner.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Top KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Overall Accuracy</span>
              <Target className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {stats.overallAccuracy}%
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Across all attempted questions
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Tests Completed</span>
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {stats.testsTaken}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Average score: {stats.avgScorePct}% of max
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Unique Qs Solved</span>
              <Database className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {stats.attemptedCount}
              <span className="text-sm font-medium text-slate-400">
                {' '}/ {allQuestions.length}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Excluded automatically to avoid repeats
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-1">
                Ready to Practice?
              </div>
              <p className="text-sm font-medium text-indigo-50">
                Launch a custom JEE Main or Advanced CBT test.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartConfigure}
              className="mt-3 w-full py-2 rounded-lg bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" />
              Configure Mock Test
            </button>
          </div>
        </section>

        {/* Subject Mastery + Backup & Reset */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Subject-wise Mastery */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-600" />
                Subject-wise Mastery
              </h2>
              <span className="text-xs text-slate-500">Accuracy &amp; Marks Efficiency</span>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {SUBJECTS.map((subj) => {
                const m = stats.subjectMastery[subj];
                const accent = SUBJECT_ACCENT[subj];
                return (
                  <div
                    key={subj}
                    className="rounded-xl border border-slate-200 p-4 bg-slate-50/60"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${accent.badge}`}
                      >
                        {subj}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 tabular-nums">
                        {m.attempted} Qs
                      </span>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600 font-medium">Accuracy</span>
                        <span className="font-bold text-slate-900 tabular-nums">
                          {m.accuracy}%
                        </span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${accent.bar} rounded-full transition-all`}
                          style={{ width: `${m.accuracy}%` }}
                        />
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 flex justify-between pt-2 border-t border-slate-200">
                      <span>Score: <strong className="text-slate-900">{m.scored}/{m.maxScore}</strong></span>
                      <span className="text-emerald-700 font-semibold">{m.correct}✓</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Backup, Restore & Reset Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-1">
                Backup &amp; Pool Controls
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Export your complete profile (history, accuracy, attempted IDs, and custom questions) to JSON, or reset your anti-repetition lock.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="w-full py-2.5 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4" />
                Backup Progress (.json)
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleUploadBackup}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-3.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <Upload className="w-4 h-4" />
                Restore from Backup (.json)
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  disabled={stats.attemptedCount === 0}
                  className="w-full py-2 px-3 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 disabled:opacity-50 disabled:cursor-not-allowed text-amber-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Attempted History ({stats.attemptedCount})
                </button>
              ) : (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 space-y-2">
                  <div className="flex items-start gap-2 text-xs text-amber-900 font-medium">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                    <span>
                      Clear {stats.attemptedCount} solved IDs so you can re-practice all questions? Past test scores stay intact.
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleConfirmReset}
                      className="flex-1 py-1.5 rounded bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
                    >
                      Yes, Reset Pool
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 py-1.5 rounded bg-white border border-slate-300 text-slate-700 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Past Test History Table */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <History className="w-4 h-4 text-indigo-600" />
              Past Test History
            </h2>
            <span className="text-xs text-slate-500">
              {user.testHistory?.length || 0} completed attempt(s)
            </span>
          </div>

          {!user.testHistory || user.testHistory.length === 0 ? (
            <div className="p-10 text-center text-slate-500 text-sm">
              No mock tests completed yet. Click <strong className="text-slate-700">New Mock Test</strong> to begin!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Date &amp; Time</th>
                    <th className="py-3 px-4">Exam Level</th>
                    <th className="py-3 px-4">Subjects</th>
                    <th className="py-3 px-4">Score</th>
                    <th className="py-3 px-4">Accuracy</th>
                    <th className="py-3 px-4">Est. Percentile</th>
                    <th className="py-3 px-5 text-right">Solutions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {user.testHistory.map((test) => (
                    <tr key={test.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-5 text-slate-700 font-medium whitespace-nowrap">
                        {new Date(test.completedAt).toLocaleString([], {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            test.examLevel === 'Advanced'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          JEE {test.examLevel}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {(test.subjects || []).join(', ')}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 tabular-nums">
                        {test.totalScore} / {test.maxScore}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700 tabular-nums">
                        {test.accuracy}%
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-indigo-700 tabular-nums">
                        {test.percentile}%ile
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewTest(test)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-semibold transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
