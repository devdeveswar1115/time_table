import { useState, useEffect } from "react";
import { DaySchedule, TIMETABLE } from "@/lib/timetableData";

export function useTimetable() {
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  // Initialize from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("ncsc502_completed_days");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCompletedDays(parsed);
      } catch (e) {
        console.error("Failed to parse saved progress:", e);
      }
    }
    setSchedule(TIMETABLE);
  }, []);

  // Save to localStorage whenever completedDays changes
  useEffect(() => {
    if (completedDays.length > 0 || schedule.length > 0) {
      localStorage.setItem(
        "ncsc502_completed_days",
        JSON.stringify(completedDays)
      );
    }
  }, [completedDays]);

  const toggleDayCompletion = (dayNumber: number) => {
    setCompletedDays(prev => {
      if (prev.includes(dayNumber)) {
        return prev.filter(d => d !== dayNumber);
      } else {
        return [...prev, dayNumber];
      }
    });
  };

  const markAllComplete = () => {
    setCompletedDays(schedule.map(day => day.day));
  };

  const resetProgress = () => {
    setCompletedDays([]);
    localStorage.removeItem("ncsc502_completed_days");
  };

  const getProgressPercentage = () => {
    if (schedule.length === 0) return 0;
    return Math.round((completedDays.length / schedule.length) * 100);
  };

  const getRemainingDays = () => {
    return schedule.length - completedDays.length;
  };

  const getDayStatus = (dayNumber: number) => {
    return completedDays.includes(dayNumber);
  };

  return {
    schedule,
    completedDays,
    toggleDayCompletion,
    markAllComplete,
    resetProgress,
    getProgressPercentage,
    getRemainingDays,
    getDayStatus,
  };
}
