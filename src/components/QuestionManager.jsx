import React, { useMemo, useRef, useState } from 'react';
import katex from 'katex';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Edit3,
  FileJson,
  ListChecks,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  AlertCircle,
  AlertTriangle,
} from 'lucide-react';
import { CHAPTER_CATALOG, SUBJECTS } from '../data/questionBank';
import { isValidQuestion } from '../utils/examEngine';
import {
  deleteQuestionById,
  resetCustomBankChanges,
  saveCustomQuestion,
  saveCustomQuestionsBatch,
} from '../utils/storage';
import MathText from './MathRenderer';

function createEmptyDraft() {
  return {
    id: `CUSTOM-${Date.now().toString().slice(-5)}`,
    subject: 'Physics',
    chapter: CHAPTER_CATALOG.Physics[0].name,
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'Custom Question',
    question: '',
    options: ['', '', '', ''],
    correctSCQ: 0,
    correctMCQ: [0],
    correctNumerical: '0',
    tolerance: '0',
    matrixRows: ['A. ', 'B. ', 'C. ', 'D. '],
    matrixCols: ['p. ', 'q. ', 'r. ', 's. '],
    matrixCorrect: { A: ['p'], B: ['q'], C: ['r'], D: ['s'] },
    solution: '',
  };
}

/**
 * Validates all $...$ and $$...$$ KaTeX segments inside a string.
 * Returns an array of error messages (empty if all valid).
 */
function findKatexErrors(text, fieldLabel) {
  if (!text || typeof text !== 'string') return [];
  const errors = [];

  // Check for unmatched $ delimiters (excluding escaped \$)
  const strippedBlocks = text.replace(/\$\$[\s\S]+?\$\$/g, '');
  const unescapedDollars = strippedBlocks.replace(/\\\$/g, '').match(/\$/g);
  if (unescapedDollars && unescapedDollars.length % 2 !== 0) {
    errors.push(`${fieldLabel}: Unmatched '$' delimiter`);
  }

  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const isBlock = raw.startsWith('$$') && raw.endsWith('$$');
    const expr = isBlock ? raw.slice(2, -2).trim() : raw.slice(1, -1).trim();
    try {
      katex.renderToString(expr, {
        displayMode: isBlock,
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      errors.push(`${fieldLabel}: ${err.message}`);
    }
  }
  return errors;
}

function validateQuestionKatex(q) {
  const errs = [
    ...findKatexErrors(q.question, 'question'),
    ...findKatexErrors(q.solution, 'solution'),
  ];
  if (Array.isArray(q.options)) {
    q.options.forEach((opt, i) => {
      errs.push(...findKatexErrors(opt, `option ${String.fromCharCode(65 + i)}`));
    });
  }
  if (Array.isArray(q.matrixRows)) {
    q.matrixRows.forEach((r, i) => errs.push(...findKatexErrors(r, `matrixRow ${i + 1}`)));
  }
  if (Array.isArray(q.matrixCols)) {
    q.matrixCols.forEach((c, i) => errs.push(...findKatexErrors(c, `matrixCol ${i + 1}`)));
  }
  return errs;
}

const SAMPLE_BATCH_JSON = JSON.stringify(
  [
    {
      id: 'PHY-KIN-C01',
      subject: 'Physics',
      chapter: 'Kinematics & Laws of Motion',
      classLevel: '11',
      examLevel: 'Main',
      type: 'SCQ',
      sourceTag: 'Custom Imported',
      question:
        'A particle moves along the $x$-axis such that $x(t) = 2t^3 - 6t^2 + 5\\text{ m}$. At what time $t > 0$ does its acceleration vanish?',
      options: ['$1\\text{ s}$', '$2\\text{ s}$', '$3\\text{ s}$', '$0.5\\text{ s}$'],
      correctAnswer: 0,
      solution:
        'Velocity $v = 6t^2 - 12t$ and acceleration $a = 12t - 12 = 0 \\implies t = 1\\text{ s}$.',
    },
    {
      id: 'MAT-INT-C01',
      subject: 'Mathematics',
      chapter: 'Definite & Indefinite Integration',
      classLevel: '12',
      examLevel: 'Advanced',
      type: 'NUMERICAL',
      sourceTag: 'Custom Imported',
      question: 'Evaluate $\\displaystyle \\int_0^2 (3x^2 + 2x)\\,dx$.',
      correctAnswer: 12,
      tolerance: 0,
      solution: '$\\left[x^3 + x^2\\right]_0^2 = 8 + 4 = 12$.',
    },
  ],
  null,
  2
);

export default function QuestionManager({
  allQuestions,
  onQuestionsUpdated,
  onBack,
}) {
  const [activeTab, setActiveTab] = useState('browse'); // 'browse' | 'bulk'
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [visibleLimit, setVisibleLimit] = useState(60);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(createEmptyDraft);
  const [feedback, setFeedback] = useState(null);

  // Bulk JSON Import state
  const [bulkJsonText, setBulkJsonText] = useState('');
  const [overwriteDuplicates, setOverwriteDuplicates] = useState(false);
  const bulkFileRef = useRef(null);

  const existingIdSet = useMemo(() => new Set(allQuestions.map((q) => q.id)), [allQuestions]);

  const filteredList = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return allQuestions.filter((q) => {
      if (subjectFilter !== 'ALL' && q.subject !== subjectFilter) return false;
      if (levelFilter !== 'ALL' && q.examLevel !== levelFilter) return false;
      if (!term) return true;
      return (
        q.id.toLowerCase().includes(term) ||
        q.chapter.toLowerCase().includes(term) ||
        q.question.toLowerCase().includes(term)
      );
    });
  }, [allQuestions, searchTerm, subjectFilter, levelFilter]);

  // Live analysis of pasted Bulk JSON
  const bulkAnalysis = useMemo(() => {
    const trimmed = bulkJsonText.trim();
    if (!trimmed) return null;

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      return { parseError: err.message, items: [] };
    }

    const rawList = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.questions)
      ? parsed.questions
      : [parsed];

    const seenInBatch = new Set();
    const items = rawList.map((q, idx) => {
      const schemaOk = isValidQuestion(q);
      const katexErrors = schemaOk ? validateQuestionKatex(q) : [];
      const dupInBatch = q?.id ? seenInBatch.has(q.id) : false;
      const dupInBank = q?.id ? existingIdSet.has(q.id) : false;
      if (q?.id) seenInBatch.add(q.id);

      let status = 'valid';
      let reason = 'Ready to import';
      if (!schemaOk) {
        status = 'invalid';
        reason = 'Missing or invalid required fields (id, subject, chapter, examLevel, type, question, solution, answer)';
      } else if (katexErrors.length > 0) {
        status = 'katex_error';
        reason = katexErrors[0];
      } else if (dupInBatch) {
        status = 'duplicate';
        reason = 'Duplicate ID inside pasted JSON batch';
      } else if (dupInBank && !overwriteDuplicates) {
        status = 'duplicate';
        reason = 'ID already exists in active bank (will skip unless overwrite enabled)';
      }

      return {
        index: idx,
        question: q,
        id: q?.id || `Item #${idx + 1}`,
        status,
        reason,
        katexErrors,
      };
    });

    const validCount = items.filter((i) => i.status === 'valid').length;
    const dupCount = items.filter((i) => i.status === 'duplicate').length;
    const errorCount = items.filter((i) => i.status === 'invalid' || i.status === 'katex_error').length;

    return { parseError: null, items, validCount, dupCount, errorCount };
  }, [bulkJsonText, existingIdSet, overwriteDuplicates]);

  const startNewQuestion = () => {
    setActiveTab('browse');
    setDraft(createEmptyDraft());
    setEditing(true);
    setFeedback(null);
  };

  const startEditQuestion = (q) => {
    setDraft({
      id: q.id,
      subject: q.subject,
      chapter: q.chapter,
      classLevel: q.classLevel || '11',
      examLevel: q.examLevel,
      type: q.type,
      sourceTag: q.sourceTag || 'Custom Question',
      question: q.question,
      options: q.options ? [...q.options] : ['', '', '', ''],
      correctSCQ: q.type === 'SCQ' ? q.correctAnswer : 0,
      correctMCQ: q.type === 'MCQ' ? [...q.correctAnswer] : [0],
      correctNumerical: q.type === 'NUMERICAL' ? String(q.correctAnswer) : '0',
      tolerance: q.type === 'NUMERICAL' ? String(q.tolerance ?? 0) : '0',
      matrixRows: q.matrixRows ? [...q.matrixRows] : ['A. ', 'B. ', 'C. ', 'D. '],
      matrixCols: q.matrixCols ? [...q.matrixCols] : ['p. ', 'q. ', 'r. ', 's. '],
      matrixCorrect:
        q.type === 'MATRIX' && q.correctAnswer
          ? { ...q.correctAnswer }
          : { A: ['p'], B: ['q'], C: ['r'], D: ['s'] },
      solution: q.solution,
    });
    setEditing(true);
    setFeedback(null);
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    setFeedback(null);

    const base = {
      id: draft.id.trim(),
      subject: draft.subject,
      chapter: draft.chapter,
      classLevel: draft.classLevel,
      examLevel: draft.examLevel,
      type: draft.type,
      sourceTag: draft.sourceTag.trim() || 'Custom Question',
      question: draft.question.trim(),
      solution: draft.solution.trim(),
    };

    if (draft.type === 'SCQ') {
      base.options = draft.options.map((o) => o.trim());
      base.correctAnswer = Number(draft.correctSCQ);
    } else if (draft.type === 'MCQ') {
      base.options = draft.options.map((o) => o.trim());
      base.correctAnswer = [...draft.correctMCQ].sort((a, b) => a - b);
    } else if (draft.type === 'NUMERICAL') {
      base.correctAnswer = Number(draft.correctNumerical);
      base.tolerance = Number(draft.tolerance) || 0;
    } else if (draft.type === 'MATRIX') {
      base.matrixRows = draft.matrixRows.map((r) => r.trim());
      base.matrixCols = draft.matrixCols.map((c) => c.trim());
      base.correctAnswer = draft.matrixCorrect;
    }

    const katexErrs = validateQuestionKatex(base);
    if (katexErrs.length > 0) {
      setFeedback({ type: 'error', text: `KaTeX syntax error — ${katexErrs[0]}` });
      return;
    }

    const res = saveCustomQuestion(base);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }

    onQuestionsUpdated(res.questions);
    setEditing(false);
    setFeedback({ type: 'success', text: `Saved question "${base.id}" cleanly.` });
  };

  const handleBulkImportSubmit = () => {
    if (!bulkAnalysis || bulkAnalysis.parseError) return;
    const validQuestions = bulkAnalysis.items
      .filter((i) => i.status === 'valid')
      .map((i) => i.question);

    const res = saveCustomQuestionsBatch(validQuestions, { overwriteDuplicates });
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }

    onQuestionsUpdated(res.questions);
    setFeedback({
      type: 'success',
      text: `Imported ${res.importedCount} question(s) into localStorage! Total active bank size is now ${res.questions.length}.`,
    });
    setBulkJsonText('');
    setActiveTab('browse');
  };

  const handleBulkFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setBulkJsonText(String(reader.result || ''));
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyPrompt = () => {
    const promptText = `Generate 20 JEE Main / JEE Advanced questions as a JSON array matching this exact schema. Escape all LaTeX backslashes (e.g. \\\\frac, \\\\text) for valid JSON, and wrap inline math in $...$:\n${SAMPLE_BATCH_JSON}`;
    navigator.clipboard?.writeText(promptText);
    setFeedback({
      type: 'success',
      text: 'Copied AI JSON generation prompt & schema to clipboard!',
    });
  };

  const handleDelete = (id) => {
    const updated = deleteQuestionById(id);
    onQuestionsUpdated(updated);
    setFeedback({ type: 'success', text: `Removed question "${id}" from active pool.` });
  };

  const handleResetAllCustom = () => {
    const updated = resetCustomBankChanges();
    onQuestionsUpdated(updated);
    setFeedback({ type: 'success', text: 'Restored built-in question bank defaults.' });
  };

  const chaptersForDraftSubject = CHAPTER_CATALOG[draft.subject] || [];

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Question Bank Manager ({allQuestions.length} Total)
              </h1>
              <p className="text-xs text-slate-500">
                Browse built-in modules (<code>physicsQuestions.js</code>, <code>chemistryQuestions.js</code>, <code>mathQuestions.js</code>) or bulk-import JSON batches.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetAllCustom}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restore Defaults
            </button>
            <button
              type="button"
              onClick={startNewQuestion}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Single Question
            </button>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-2 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
              activeTab === 'browse'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            Browse &amp; Edit Bank ({allQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('bulk');
              setEditing(false);
            }}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
              activeTab === 'bulk'
                ? 'bg-indigo-600 text-white'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            <FileJson className="w-3.5 h-3.5" />
            Bulk Import Questions (JSON)
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {feedback && (
          <div
            className={`p-3.5 rounded-xl border text-sm flex items-center justify-between gap-2 ${
              feedback.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* TAB 2: BULK JSON IMPORTER */}
        {activeTab === 'bulk' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Bulk Import Questions (JSON + Live KaTeX Validator)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Paste 20–100+ questions as a JSON array. Every item is checked for valid schema, duplicate IDs, and valid KaTeX formulas before saving to <code>localStorage</code>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBulkJsonText(SAMPLE_BATCH_JSON)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700"
                >
                  Load Sample JSON
                </button>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy AI Schema Prompt
                </button>
                <input
                  ref={bulkFileRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleBulkFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => bulkFileRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload .json File
                </button>
              </div>
            </div>

            <textarea
              rows={12}
              value={bulkJsonText}
              onChange={(e) => setBulkJsonText(e.target.value)}
              placeholder='Paste JSON array here, e.g. [ { "id": "PHY-KIN-C01", "subject": "Physics", ... } ]'
              className="w-full p-4 rounded-xl border border-slate-300 font-mono text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={overwriteDuplicates}
                  onChange={(e) => setOverwriteDuplicates(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600"
                />
                Overwrite existing questions if IDs match
              </label>

              <button
                type="button"
                disabled={!bulkAnalysis || bulkAnalysis.parseError || bulkAnalysis.validCount === 0}
                onClick={handleBulkImportSubmit}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-bold shadow-sm flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Import {bulkAnalysis?.validCount || 0} Valid Question(s)
              </button>
            </div>

            {/* Live Validation Report */}
            {bulkAnalysis && (
              <div className="space-y-3 pt-2 border-t border-slate-200">
                {bulkAnalysis.parseError ? (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-mono">
                    JSON Parse Error: {bulkAnalysis.parseError}
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap gap-3 text-xs font-bold">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                        Valid &amp; KaTeX-Clean: {bulkAnalysis.validCount}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                        Duplicate IDs: {bulkAnalysis.dupCount}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800">
                        Schema / KaTeX Errors: {bulkAnalysis.errorCount}
                      </span>
                    </div>

                    <div className="max-h-72 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100">
                      {bulkAnalysis.items.map((item) => (
                        <div key={item.index} className="p-3 text-xs flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-slate-800">
                                {item.id}
                              </span>
                              {item.question?.subject && (
                                <span className="text-slate-500">
                                  {item.question.subject} • {item.question.chapter} ({item.question.examLevel})
                                </span>
                              )}
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                item.status === 'valid'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : item.status === 'duplicate'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {item.status === 'valid' ? 'Valid' : item.reason}
                            </span>
                          </div>
                          {item.status === 'valid' && (
                            <div className="text-slate-600 line-clamp-1">
                              <MathText text={item.question.question} />
                            </div>
                          )}
                          {item.katexErrors.length > 0 && (
                            <div className="text-[11px] text-rose-700 flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>{item.katexErrors.join(' | ')}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 1: SINGLE QUESTION EDITOR + BROWSE BANK */}
        {activeTab === 'browse' && (
          <>
            {editing && (
              <form
                onSubmit={handleSaveDraft}
                className="bg-white rounded-2xl border-2 border-indigo-200 shadow-lg p-6 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Question Editor (Supports KaTeX $...$ and $$...$$)
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Question ID
                    </label>
                    <input
                      type="text"
                      required
                      value={draft.id}
                      onChange={(e) => setDraft({ ...draft, id: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Subject
                    </label>
                    <select
                      value={draft.subject}
                      onChange={(e) => {
                        const subj = e.target.value;
                        const firstCh = CHAPTER_CATALOG[subj]?.[0];
                        setDraft({
                          ...draft,
                          subject: subj,
                          chapter: firstCh?.name || '',
                          classLevel: firstCh?.classLevel || '11',
                        });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Chapter
                    </label>
                    <select
                      value={draft.chapter}
                      onChange={(e) => {
                        const chObj = chaptersForDraftSubject.find((c) => c.name === e.target.value);
                        setDraft({
                          ...draft,
                          chapter: e.target.value,
                          classLevel: chObj?.classLevel || '11',
                        });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                    >
                      {chaptersForDraftSubject.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name} (Class {c.classLevel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                        Level
                      </label>
                      <select
                        value={draft.examLevel}
                        onChange={(e) => setDraft({ ...draft, examLevel: e.target.value })}
                        className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                      >
                        <option value="Main">Main</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                        Type
                      </label>
                      <select
                        value={draft.type}
                        onChange={(e) => setDraft({ ...draft, type: e.target.value })}
                        className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                      >
                        <option value="SCQ">SCQ</option>
                        <option value="MCQ">MCQ</option>
                        <option value="NUMERICAL">NUMERICAL</option>
                        <option value="MATRIX">MATRIX</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Question Statement (KaTeX supported)
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={draft.question}
                      onChange={(e) => setDraft({ ...draft, question: e.target.value })}
                      placeholder="e.g., Find $\int_0^1 x^2\,dx$."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Live KaTeX Preview
                    </div>
                    <div className="text-sm text-slate-900">
                      {draft.question ? (
                        <MathText text={draft.question} />
                      ) : (
                        <span className="text-slate-400 italic">Type question text to preview math...</span>
                      )}
                    </div>
                  </div>
                </div>

                {(draft.type === 'SCQ' || draft.type === 'MCQ') && (
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase text-slate-500">
                      Options (Select correct answer{draft.type === 'MCQ' ? 's' : ''})
                    </label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {draft.options.map((opt, idx) => {
                        const isChecked =
                          draft.type === 'SCQ'
                            ? draft.correctSCQ === idx
                            : draft.correctMCQ.includes(idx);
                        return (
                          <div key={idx} className="flex items-center gap-2">
                            <input
                              type={draft.type === 'SCQ' ? 'radio' : 'checkbox'}
                              name="correctOption"
                              checked={isChecked}
                              onChange={() => {
                                if (draft.type === 'SCQ') {
                                  setDraft({ ...draft, correctSCQ: idx });
                                } else {
                                  const next = draft.correctMCQ.includes(idx)
                                    ? draft.correctMCQ.filter((i) => i !== idx)
                                    : [...draft.correctMCQ, idx];
                                  setDraft({ ...draft, correctMCQ: next });
                                }
                              }}
                            />
                            <span className="text-xs font-bold text-slate-700">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <input
                              type="text"
                              required
                              value={opt}
                              onChange={(e) => {
                                const next = [...draft.options];
                                next[idx] = e.target.value;
                                setDraft({ ...draft, options: next });
                              }}
                              placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {draft.type === 'NUMERICAL' && (
                  <div className="grid sm:grid-cols-2 gap-4 max-w-md">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                        Correct Numerical Answer
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={draft.correctNumerical}
                        onChange={(e) => setDraft({ ...draft, correctNumerical: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                        Tolerance (0 for exact)
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={draft.tolerance}
                        onChange={(e) => setDraft({ ...draft, tolerance: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                      />
                    </div>
                  </div>
                )}

                {draft.type === 'MATRIX' && (
                  <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="block text-[11px] font-bold uppercase text-slate-500">
                          Column I Rows (A, B, C, D)
                        </label>
                        {draft.matrixRows.map((row, idx) => (
                          <input
                            key={idx}
                            type="text"
                            required
                            value={row}
                            onChange={(e) => {
                              const next = [...draft.matrixRows];
                              next[idx] = e.target.value;
                              setDraft({ ...draft, matrixRows: next });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                        ))}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[11px] font-bold uppercase text-slate-500">
                          Column II Options (p, q, r, s)
                        </label>
                        {draft.matrixCols.map((col, idx) => (
                          <input
                            key={idx}
                            type="text"
                            required
                            value={col}
                            onChange={(e) => {
                              const next = [...draft.matrixCols];
                              next[idx] = e.target.value;
                              setDraft({ ...draft, matrixCols: next });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                        Correct Matrix Mapping
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['A', 'B', 'C', 'D'].map((rowKey) => (
                          <div key={rowKey} className="bg-white border border-slate-200 rounded-lg p-2">
                            <div className="text-xs font-bold text-slate-700 mb-1">Row {rowKey}</div>
                            <div className="flex gap-1.5 flex-wrap">
                              {['p', 'q', 'r', 's'].map((colKey) => {
                                const checked = (draft.matrixCorrect[rowKey] || []).includes(colKey);
                                return (
                                  <label key={colKey} className="inline-flex items-center gap-1 text-xs cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => {
                                        const curr = draft.matrixCorrect[rowKey] || [];
                                        const nextRow = checked
                                          ? curr.filter((c) => c !== colKey)
                                          : [...curr, colKey].sort();
                                        setDraft({
                                          ...draft,
                                          matrixCorrect: { ...draft.matrixCorrect, [rowKey]: nextRow },
                                        });
                                      }}
                                    />
                                    {colKey}
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Step-by-Step Solution (KaTeX supported)
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={draft.solution}
                    onChange={(e) => setDraft({ ...draft, solution: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm"
                  >
                    Save Question
                  </button>
                </div>
              </form>
            )}

            {/* Filter & Search Bar */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3 shadow-sm">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setVisibleLimit(60);
                  }}
                  placeholder="Search by ID, chapter, or formula..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>

              <select
                value={subjectFilter}
                onChange={(e) => {
                  setSubjectFilter(e.target.value);
                  setVisibleLimit(60);
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                <option value="ALL">All Subjects</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <select
                value={levelFilter}
                onChange={(e) => {
                  setLevelFilter(e.target.value);
                  setVisibleLimit(60);
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                <option value="ALL">Main &amp; Advanced</option>
                <option value="Main">JEE Main</option>
                <option value="Advanced">JEE Advanced</option>
              </select>

              <span className="text-xs font-bold text-slate-500">
                Showing {Math.min(visibleLimit, filteredList.length)} of {filteredList.length} matching
              </span>
            </div>

            {/* Question List */}
            <div className="space-y-3">
              {filteredList.slice(0, visibleLimit).map((q) => (
                <div
                  key={q.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                        {q.id}
                      </span>
                      <span className="text-xs font-bold text-slate-800">{q.subject}</span>
                      <span className="text-xs text-slate-500">• {q.chapter}</span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          q.examLevel === 'Advanced'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        JEE {q.examLevel} • {q.type}
                      </span>
                      {q.isCustom && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          Custom
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-700 line-clamp-2">
                      <MathText text={q.question} />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditQuestion(q)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(q.id)}
                      className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredList.length > visibleLimit && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((v) => v + 60)}
                  className="px-5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 shadow-sm"
                >
                  Load More ({filteredList.length - visibleLimit} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
