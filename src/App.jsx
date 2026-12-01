import React, { useState } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import TestConfigurator from './components/TestConfigurator';
import NTAExamInterface from './components/NTAExamInterface';
import ResultAnalytics from './components/ResultAnalytics';
import QuestionManager from './components/QuestionManager';
import {
  getCurrentUser,
  getEffectiveQuestionBank,
  logoutUser,
  resetAttemptedHistory,
  resetChapterAttemptedHistory,
  saveCompletedTest,
} from './utils/storage';

export default function App() {
  const [user, setUser] = useState(() => getCurrentUser());
  const [allQuestions, setAllQuestions] = useState(() => getEffectiveQuestionBank());
  const [view, setView] = useState(() => (getCurrentUser() ? 'dashboard' : 'auth'));
  const [activeExamConfig, setActiveExamConfig] = useState(null);
  const [activeReviewTest, setActiveReviewTest] = useState(null);

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setAllQuestions(getEffectiveQuestionBank());
    setView('dashboard');
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setActiveExamConfig(null);
    setActiveReviewTest(null);
    setView('auth');
  };

  const handleResetAttempted = () => {
    if (!user) return;
    const updated = resetAttemptedHistory(user.username);
    if (updated) setUser(updated);
  };

  const handleResetChapterHistory = (subject, chapter, examLevel) => {
    if (!user) return;
    const updated = resetChapterAttemptedHistory(
      user.username,
      subject,
      chapter,
      examLevel,
      allQuestions
    );
    if (updated) setUser(updated);
  };

  const handleLaunchExam = (config) => {
    setActiveExamConfig(config);
    setView('exam');
  };

  const handleCompleteTest = (testRecord, newlyAttemptedIds) => {
    if (user) {
      const updated = saveCompletedTest(user.username, testRecord, newlyAttemptedIds);
      if (updated) setUser(updated);
    }
    setActiveExamConfig(null);
    setActiveReviewTest(testRecord);
    setView('results');
  };

  if (!user || view === 'auth') {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  if (view === 'configure') {
    return (
      <TestConfigurator
        user={user}
        allQuestions={allQuestions}
        onBack={() => setView('dashboard')}
        onResetChapterHistory={handleResetChapterHistory}
        onLaunchExam={handleLaunchExam}
      />
    );
  }

  if (view === 'exam' && activeExamConfig) {
    return (
      <NTAExamInterface
        user={user}
        examConfig={activeExamConfig}
        onCompleteTest={handleCompleteTest}
      />
    );
  }

  if (view === 'results' && activeReviewTest) {
    return (
      <ResultAnalytics
        testRecord={activeReviewTest}
        onBackToDashboard={() => setView('dashboard')}
        onNewTest={() => setView('configure')}
      />
    );
  }

  if (view === 'questions') {
    return (
      <QuestionManager
        allQuestions={allQuestions}
        onQuestionsUpdated={(next) => setAllQuestions(next)}
        onBack={() => setView('dashboard')}
      />
    );
  }

  return (
    <Dashboard
      user={user}
      allQuestions={allQuestions}
      onStartConfigure={() => setView('configure')}
      onReviewTest={(test) => {
        setActiveReviewTest(test);
        setView('results');
      }}
      onOpenQuestionManager={() => setView('questions')}
      onResetAttempted={handleResetAttempted}
      onUserRestored={(restored) => {
        setUser(restored);
        setAllQuestions(getEffectiveQuestionBank());
      }}
      onLogout={handleLogout}
    />
  );
}
