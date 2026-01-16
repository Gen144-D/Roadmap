'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { UserPreferences } from '@/types';

interface OnboardingQuizProps {
  onComplete: (preferences: UserPreferences) => void;
}

const quizSteps = [
  {
    id: 'experience',
    title: 'What\'s your trading experience level?',
    type: 'multiple-choice',
    options: [
      { value: 'none', label: 'No experience - complete beginner' },
      { value: 'beginner', label: 'Beginner - I know the basics' },
      { value: 'intermediate', label: 'Intermediate - I have some trading experience' },
      { value: 'advanced', label: 'Advanced - I trade regularly' }
    ]
  },
  {
    id: 'capital',
    title: 'What\'s your available capital?',
    type: 'multiple-choice',
    options: [
      { value: '<10k', label: '₱10,000 or less' },
      { value: '10k-50k', label: '₱10,000 - ₱50,000' },
      { value: '50k-100k', label: '₱50,000 - ₱100,000' },
      { value: '>100k', label: 'More than ₱100,000' }
    ]
  },
  {
    id: 'interests',
    title: 'Which markets interest you? (Select all that apply)',
    type: 'multiple-select',
    options: [
      { value: 'stocks', label: 'Philippine Stocks (PSE)' },
      { value: 'forex', label: 'Forex Trading' },
      { value: 'crypto', label: 'Cryptocurrency' }
    ]
  },
  {
    id: 'dailyTime',
    title: 'How much time can you dedicate daily?',
    type: 'multiple-choice',
    options: [
      { value: '<30min', label: 'Less than 30 minutes' },
      { value: '30min-1hr', label: '30 minutes to 1 hour' },
      { value: '1-2hrs', label: '1-2 hours' },
      { value: '>2hrs', label: 'More than 2 hours' }
    ]
  },
  {
    id: 'goal',
    title: 'What\'s your primary goal?',
    type: 'multiple-choice',
    options: [
      { value: 'side-income', label: 'Generate side income' },
      { value: 'full-time', label: 'Become a full-time trader' },
      { value: 'long-term-investing', label: 'Long-term wealth building' }
    ]
  }
];

export function OnboardingQuiz({ onComplete }: OnboardingQuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [preferences, setPreferences] = useState<Partial<UserPreferences>>({
    interests: []
  });

  const currentQuestion = quizSteps[currentStep];

  const handleSelect = (value: string | string[]) => {
    const fieldName = currentQuestion.id as keyof UserPreferences;
    
    if (currentQuestion.type === 'multiple-select') {
      const currentInterests = preferences.interests || [];
      const newInterests = currentInterests.includes(value as any)
        ? currentInterests.filter(i => i !== value)
        : [...currentInterests, value as any];
      setPreferences({
        ...preferences,
        [fieldName]: newInterests
      });
    } else {
      setPreferences({
        ...preferences,
        [fieldName]: value
      });
    }
  };

  const handleNext = () => {
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete the quiz
      if (preferences.interests && preferences.interests.length > 0) {
        onComplete(preferences as UserPreferences);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepComplete = () => {
    const value = preferences[currentQuestion.id as keyof UserPreferences];
    if (currentQuestion.type === 'multiple-select') {
      return Array.isArray(value) && value.length > 0;
    }
    return value !== undefined && value !== null;
  };

  const isSelected = (option: string) => {
    const value = preferences[currentQuestion.id as keyof UserPreferences];
    if (currentQuestion.type === 'multiple-select') {
      return Array.isArray(value) && value.includes(option as any);
    }
    return value === option;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Question {currentStep + 1} of {quizSteps.length}
            </h2>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {Math.round(((currentStep + 1) / quizSteps.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / quizSteps.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Container */}
        <motion.div
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          key={currentStep}
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {currentQuestion.title}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-8">
            <AnimatePresence mode="wait">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={option.value}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSelect(option.value)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition ${
                    isSelected(option.value)
                      ? 'border-blue-600 bg-blue-50 dark:bg-slate-700'
                      : 'border-gray-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded ${
                        currentQuestion.type === 'multiple-select' ? 'rounded' : 'rounded-full'
                      } border-2 flex items-center justify-center mr-3 transition ${
                        isSelected(option.value)
                          ? 'bg-blue-600 border-blue-600'
                          : 'border-gray-300 dark:border-slate-500'
                      }`}
                    >
                      {isSelected(option.value) && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className="text-gray-800 dark:text-gray-200 font-medium">{option.label}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!isStepComplete()}
              className="flex-1 px-4 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {currentStep === quizSteps.length - 1 ? 'Complete' : 'Next'}
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
