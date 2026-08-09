/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardCheck, Download, Lock, Key, X, Eye, EyeOff, ShieldAlert } from 'lucide-react';

import { questions, dimensions } from './questions';
import { EquityLevel, Question, Dimension } from './types';
import { scorm } from './scorm';

// Components
import Introduction from './components/Introduction';
import QuestionCard from './components/QuestionCard';
import DimensionFeedback from './components/DimensionFeedback';
import FinalDashboard from './components/FinalDashboard';

export default function App() {
  // State
  const [step, setStep] = useState<'intro' | 'question' | 'dimension-feedback' | 'final'>('intro');
  const [answers, setAnswers] = useState<Record<number, EquityLevel>>(() => {
    try {
      const saved = localStorage.getItem('me_assessment_answers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to parse saved answers from localStorage:', e);
    }
    return {};
  });
  const [currentQuestionId, setCurrentQuestionId] = useState<number>(1);
  const [activeDimensionFeedbackId, setActiveDimensionFeedbackId] = useState<number | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  // SCORM Download Password Protection
  const [showPasswordModal, setShowPasswordModal] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showPasswordText, setShowPasswordText] = useState<boolean>(false);

  const handleOpenPasswordModal = () => {
    setPasswordInput('');
    setPasswordError(null);
    setShowPasswordText(false);
    setShowPasswordModal(true);
  };

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'M&E123') {
      const link = document.createElement('a');
      link.href = './scorm-course.zip';
      link.download = 'equitable-me-reflection-scorm12.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setShowPasswordModal(false);
      setPasswordInput('');
      setPasswordError(null);
    } else {
      setPasswordError('Incorrect password. Access denied.');
    }
  };

  // Auto-resume from SCORM suspend_data or localStorage on mount
  useEffect(() => {
    try {
      let saved = scorm.getSuspendData();
      if (saved) {
        console.log('SCORM 1.2: Restoring progress from LMS suspend_data');
      } else {
        saved = localStorage.getItem('me_assessment_answers') || '';
      }

      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
          setAnswers(parsed);
          const answeredIds = Object.keys(parsed).map(Number).filter(id => !isNaN(id) && id > 0);
          if (answeredIds.length > 0) {
            const maxAnswered = Math.max(...answeredIds);
            const nextQ = Math.min(maxAnswered + 1, questions.length);
            
            if (answeredIds.length === questions.length) {
              setStep('final');
            } else {
              setCurrentQuestionId(nextQ);
              setStep('question');
            }
          }
        }
      }
    } catch (e) {
      console.error('Failed to parse answers for auto-resume:', e);
    }
  }, []);

  // SCORM Lifecycle Initialization
  useEffect(() => {
    scorm.initialize();
    // Do NOT call scorm.finish() here to avoid React Strict Mode double-render session killing.
    // Unload listeners registered in scorm.ts handle finishing cleanly when window/iframe closes.
  }, []);

  // Sync state to local storage and track SCORM progress / suspend data
  useEffect(() => {
    localStorage.setItem('me_assessment_answers', JSON.stringify(answers));
    const answeredCount = Object.keys(answers).length;
    if (answeredCount > 0) {
      scorm.setProgress(answeredCount, questions.length);
      scorm.setSuspendData(JSON.stringify(answers));
    }
  }, [answers]);

  // Track SCORM completion
  useEffect(() => {
    if (step === 'final') {
      scorm.complete();
    }
  }, [step]);

  // Handle Level Selection
  const handleSelectLevel = (level: EquityLevel) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionId]: level
    }));
  };

  // Previous Question
  const handlePrevious = () => {
    if (currentQuestionId > 1) {
      const prevId = currentQuestionId - 1;
      const currentQ = questions.find(q => q.id === currentQuestionId);
      const prevQ = questions.find(q => q.id === prevId);

      // If going backwards crosses a dimension boundary, we can still just go back cleanly
      setCurrentQuestionId(prevId);
    }
  };

  // Next Question / Finish / Dimension Boundary
  const handleNext = () => {
    const currentQ = questions.find(q => q.id === currentQuestionId);
    if (!currentQ) return;

    const currentDim = dimensions.find(d => d.id === currentQ.dimensionId);
    if (!currentDim) return;

    // Check if this question is the LAST question in the current dimension
    const lastQuestionInDimId = currentDim.questionIds[currentDim.questionIds.length - 1];

    if (currentQuestionId === lastQuestionInDimId) {
      // Trigger Dimension Feedback
      setActiveDimensionFeedbackId(currentDim.id);
      setStep('dimension-feedback');
    } else {
      // Go to next question
      setCurrentQuestionId(prev => prev + 1);
    }
  };

  // Continue from Dimension Feedback Screen
  const handleContinueFromFeedback = () => {
    if (activeDimensionFeedbackId === null) return;

    if (activeDimensionFeedbackId === 4) {
      // It was the last dimension, go to final dashboard!
      setStep('final');
      setActiveDimensionFeedbackId(null);
    } else {
      // Proceed to the first question of the next dimension
      const nextDimId = activeDimensionFeedbackId + 1;
      const nextDim = dimensions.find(d => d.id === nextDimId);
      if (nextDim && nextDim.questionIds.length > 0) {
        setCurrentQuestionId(nextDim.questionIds[0]);
        setStep('question');
        setActiveDimensionFeedbackId(null);
      }
    }
  };

  // Reset / Clear
  const handleReset = () => {
    setShowResetConfirm(true);
  };

  const confirmReset = () => {
    setAnswers({});
    setCurrentQuestionId(1);
    setActiveDimensionFeedbackId(null);
    setStep('intro');
    localStorage.removeItem('me_assessment_answers');
    localStorage.removeItem('me_assessment_action_notes');
    localStorage.removeItem('me_assessment_completed_actions');
    setShowResetConfirm(false);
  };

  // Fast Jump to a specific question (only for developer/study purposes)
  const handleJumpToQuestion = (qId: number) => {
    setCurrentQuestionId(qId);
    setStep('question');
  };

  // Get active question details
  const activeQuestion = questions.find(q => q.id === currentQuestionId) || questions[0];
  const activeDimension = dimensions.find(d => d.id === activeQuestion.dimensionId) || dimensions[0];

  // Helper to count selected levels for active feedback
  const getCountsForDimension = (dimId: number) => {
    const dim = dimensions.find(d => d.id === dimId);
    if (!dim) return { L1: 0, L2: 0, L3: 0 };

    let L1 = 0;
    let L2 = 0;
    let L3 = 0;

    dim.questionIds.forEach(qId => {
      const ans = answers[qId];
      if (ans === 'L1') L1++;
      if (ans === 'L2') L2++;
      if (ans === 'L3') L3++;
    });

    return { L1, L2, L3 };
  };

  return (
    <div className="min-h-screen bg-natural-bg flex flex-col justify-between pb-12 print:bg-white print:pb-0 print:min-h-0 print:block">
      
      {/* Sleek App Header */}
      <header className="bg-white border-b border-natural-sand/70 py-4 px-6 sticky top-0 z-30 shadow-xs no-print">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-natural-olive text-white rounded-xl shadow-md shadow-natural-olive/20">
              <ClipboardCheck size={20} />
            </div>
            <div>
              <h1 className="font-serif font-bold text-natural-olive text-base sm:text-lg tracking-tight">
                Equitable M&E Reflection Tool
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenPasswordModal}
              className="p-2.5 rounded-full border border-natural-olive/60 text-natural-olive hover:bg-natural-olive hover:text-white hover:border-transparent transition-all cursor-pointer shadow-xs flex items-center justify-center"
              title="Download SCORM 1.2 Package"
              aria-label="Download SCORM 1.2 Package"
            >
              <Download size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center print:max-w-full print:w-full print:p-0 print:m-0 print:block">
        <AnimatePresence mode="wait">
          
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Introduction onStart={() => {
                // Ensure starting a new assessment clears previous choices
                setAnswers({});
                localStorage.removeItem('me_assessment_answers');
                localStorage.removeItem('me_assessment_action_notes');
                localStorage.removeItem('me_assessment_completed_actions');
                setStep('question');
                setCurrentQuestionId(1);
              }} />
            </motion.div>
          )}

          {step === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto w-full"
            >
              <QuestionCard
                question={activeQuestion}
                selectedLevel={answers[currentQuestionId]}
                onSelectLevel={handleSelectLevel}
                onPrevious={handlePrevious}
                onNext={handleNext}
                isFirst={currentQuestionId === 1}
                totalQuestions={questions.length}
                currentNumber={currentQuestionId}
                dimensionName={activeDimension.name}
                dimensionSubtitle={activeDimension.subtitle}
              />
            </motion.div>
          )}

          {step === 'dimension-feedback' && activeDimensionFeedbackId !== null && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {(() => {
                const { L1, L2, L3 } = getCountsForDimension(activeDimensionFeedbackId);
                const activeDim = dimensions.find(d => d.id === activeDimensionFeedbackId)!;
                return (
                  <DimensionFeedback
                    dimension={activeDim}
                    l1Count={L1}
                    l2Count={L2}
                    l3Count={L3}
                    onContinue={handleContinueFromFeedback}
                    isLastDimension={activeDimensionFeedbackId === 4}
                  />
                );
              })()}
            </motion.div>
          )}

          {step === 'final' && (
            <motion.div
              key="final"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <FinalDashboard
                answers={answers}
                onReset={handleReset}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Custom Reset Confirmation Modal */}
      <AnimatePresence>
        {/* Reset Confirmation Modal */}
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-natural-sand rounded-2xl shadow-xl max-w-md w-full overflow-hidden"
            >
              <div className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                  <ClipboardCheck size={24} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-serif font-bold text-natural-olive text-lg leading-snug">
                    Reset Self-Assessment?
                  </h3>
                  <p className="text-xs sm:text-sm text-natural-ink/75 leading-relaxed font-light">
                    Are you sure you want to reset all selected choices? This will clear your current progress and cannot be undone.
                  </p>
                </div>
              </div>
              <div className="bg-natural-sand/20 border-t border-natural-sand/60 px-6 py-4 flex items-center justify-end gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 text-xs sm:text-sm font-medium text-natural-ink hover:bg-natural-sand/30 border border-natural-sand rounded-full transition-colors cursor-pointer"
                >
                  Keep Assessment
                </button>
                <button
                  onClick={confirmReset}
                  className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-full shadow-md transition-colors cursor-pointer"
                >
                  Yes, Reset Everything
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* SCORM Download Password Verification Modal */}
        {showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-natural-sand rounded-2xl shadow-xl max-w-md w-full overflow-hidden"
            >
              <div className="flex justify-between items-center px-6 pt-6 pb-2">
                <div className="flex items-center gap-2 text-natural-olive">
                  <div className="p-2 rounded-xl bg-natural-sand/40 border border-natural-sand">
                    <Lock size={18} />
                  </div>
                  <h3 className="font-serif font-bold text-natural-olive text-lg leading-snug">
                    Protected Package
                  </h3>
                </div>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="p-1.5 text-natural-accent hover:text-natural-ink hover:bg-natural-sand/30 rounded-full transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleVerifyPassword} className="p-6 pt-2 space-y-4">
                <p className="text-xs sm:text-sm text-natural-ink/75 leading-relaxed font-light">
                  Please enter the package password to download the SCORM 1.2 ZIP package.
                </p>

                <div className="space-y-1.5">
                  <label className="block text-xs font-serif font-bold text-natural-olive">
                    Package Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type={showPasswordText ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        if (passwordError) setPasswordError(null);
                      }}
                      placeholder="Enter password..."
                      autoFocus
                      className="w-full pl-3.5 pr-10 py-2.5 bg-natural-sand/20 border border-natural-sand rounded-xl text-sm font-mono text-natural-ink placeholder:font-sans placeholder:text-natural-accent focus:outline-none focus:ring-2 focus:ring-natural-olive/50 focus:border-natural-olive transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordText(!showPasswordText)}
                      className="absolute right-3 text-natural-accent hover:text-natural-olive transition-colors cursor-pointer"
                      title={showPasswordText ? "Hide password" : "Show password"}
                    >
                      {showPasswordText ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  {passwordError && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 text-xs text-red-600 pt-1 font-medium"
                    >
                      <ShieldAlert size={14} className="shrink-0" />
                      <span>{passwordError}</span>
                    </motion.div>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPasswordModal(false)}
                    className="px-4 py-2 text-xs sm:text-sm font-medium text-natural-ink hover:bg-natural-sand/30 border border-natural-sand rounded-full transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs sm:text-sm font-serif font-bold text-white bg-natural-olive hover:bg-natural-olive/90 rounded-full shadow-md transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Download size={14} />
                    <span>Download</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
