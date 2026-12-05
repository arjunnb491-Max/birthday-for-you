import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Navigate } from 'react-router-dom';
import { JOURNEY_STEPS } from '../data/birthdayContent';

const STORAGE_KEY = 'birthday_journey_unlocked_step';

const JourneyContext = createContext(null);

export function JourneyProvider({ children }) {
  const [unlockedStep, setUnlockedStep] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? parseInt(saved, 10) : 1;
      return Number.isNaN(parsed) ? 1 : Math.min(Math.max(parsed, 1), 5);
    } catch {
      return 1;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(unlockedStep));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [unlockedStep]);

  const unlockStep = useCallback((step) => {
    setUnlockedStep((prev) => Math.max(prev, Math.min(step, 5)));
  }, []);

  const resetJourney = useCallback(() => {
    setUnlockedStep(1);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const isStepUnlocked = useCallback(
    (step) => step <= unlockedStep,
    [unlockedStep]
  );

  return (
    <JourneyContext.Provider
      value={{ unlockedStep, unlockStep, resetJourney, isStepUnlocked }}
    >
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  const ctx = useContext(JourneyContext);
  if (!ctx) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return ctx;
}

export function StepGuard({ step, children }) {
  const { unlockedStep, isStepUnlocked } = useJourney();
  if (!isStepUnlocked(step)) {
    const fallback = JOURNEY_STEPS[unlockedStep - 1]?.path || '/';
    return <Navigate to={fallback} replace />;
  }
  return children;
}

