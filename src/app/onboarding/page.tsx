'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { doc, setDoc } from 'firebase/firestore';
import { getFirestoreInstance, initializeFirebase } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { OnboardingQuiz } from '@/components/onboarding/OnboardingQuiz';
import { UserPreferences } from '@/types';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, ArrowRight } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState<'quiz' | 'results' | 'loading'>('quiz');
  const [recommendation, setRecommendation] = useState('');
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const router = useRouter();
  const { user } = useAuth();

  React.useEffect(() => {
    initializeFirebase();
    if (!user) {
      router.push('/signup');
    }
  }, [user, router]);

  const handleQuizComplete = async (userPreferences: UserPreferences) => {
    setStep('loading');
    setPreferences(userPreferences);

    try {
      const db = getFirestoreInstance();
      if (!user || !db) {
        throw new Error('User or database not initialized');
      }

      // Save preferences to Firestore
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        preferences: userPreferences,
        onboardingComplete: true,
        createdAt: new Date(),
        isPremium: false,
      }, { merge: true });

      // Generate AI recommendation (simplified for now)
      const recommendationText = generateRecommendation(userPreferences);
      setRecommendation(recommendationText);
      setStep('results');
    } catch (error) {
      console.error('Error saving preferences:', error);
      // Continue anyway
      const recommendationText = generateRecommendation(userPreferences);
      setRecommendation(recommendationText);
      setStep('results');
    }
  };

  const generateRecommendation = (prefs: UserPreferences) => {
    const roadmaps = prefs.interests;
    const primaryRoadmap = roadmaps[0] === 'stocks' ? 'PSE Trader Path' : 
                           roadmaps[0] === 'forex' ? 'Forex Trading Path' :
                           'Crypto Trading Path';
    
    const timeline = prefs.experienceLevel === 'none' ? '10-12 weeks' :
                     prefs.experienceLevel === 'beginner' ? '8-10 weeks' :
                     prefs.experienceLevel === 'intermediate' ? '4-6 weeks' :
                     '2-3 weeks';

    return `Based on your profile, we recommend starting with the **${primaryRoadmap}**. 
Given your available time commitment and experience level, you can expect to complete the foundational modules in approximately **${timeline}**. 
Start with the fundamentals module and progress at your own pace. You can switch roadmaps anytime!`;
  };

  const handleStartLearning = () => {
    router.push('/dashboard');
  };

  if (!user) {
    return null; // Will redirect
  }

  if (step === 'quiz') {
    return <OnboardingQuiz onComplete={handleQuizComplete} />;
  }

  if (step === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
        />
      </div>
    );
  }

  // Results screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center">
          {/* Success Icon */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex justify-center mb-6"
          >
            <CheckCircle className="w-16 h-16 text-green-500" />
          </motion.div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            You're All Set!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Your personalized learning path is ready
          </p>

          {/* Recommendation Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-700 dark:to-slate-800 rounded-xl p-6 mb-8 text-left border border-blue-200 dark:border-slate-600"
          >
            <div className="flex gap-3 mb-4">
              <Zap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Your Recommendation</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                  {recommendation}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 gap-4 mb-8"
          >
            {preferences && (
              <>
                <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Experience</p>
                  <p className="font-semibold text-gray-900 dark:text-white capitalize">
                    {preferences.experienceLevel}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Capital</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{preferences.capital}</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Daily Time</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{preferences.dailyTime}</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Markets</p>
                  <p className="font-semibold text-gray-900 dark:text-white capitalize">
                    {preferences.interests.length > 1 ? 'Multiple' : preferences.interests[0]}
                  </p>
                </div>
              </>
            )}
          </motion.div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStartLearning}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            Start Your Learning Journey
            <ArrowRight size={20} />
          </motion.button>

          {/* Info Text */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-6">
            You can update your preferences anytime in your dashboard settings
          </p>
        </div>
      </motion.div>
    </div>
  );
}
