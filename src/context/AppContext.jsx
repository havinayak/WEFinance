import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getRecommendations } from '../engine/recommendationEngine';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [userProfile, setUserProfileState] = useState({
    age: '',
    gender: '',
    occupation: '',
    city: '',
    healthStatus: 'good',
    preExisting: [],
    smoker: false,
    drinker: false,
    annualIncome: '',
    budget: '',
    existingCoverage: '',
    insuranceTypes: [],
    coveragePreference: '',
    familySize: 1,
    priorityFeatures: [],
  });

  const [savedPlans, setSavedPlans] = useState([]);
  const [lastResults, setLastResultsState] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [reminders, setReminders] = useState([]);

  // Pomodoro session history remains local/transient for this session
  const [pomodoroHistory, setPomodoroHistory] = useState({
    totalSessions: 0,
    totalMinutes: 0,
    todaySessions: 0,
    lastSessionDate: null,
  });

  // ---- API FETCH DATA ON MOUNT ----
  const fetchData = async () => {
    try {
      // 1. Get profile
      const profRes = await fetch('/api/profile');
      if (profRes.ok) {
        const profile = await profRes.json();
        if (profile) {
          setUserProfileState(profile);
          // Calculate matches based on retrieved profile
          const recommendations = getRecommendations(profile);
          setLastResultsState(recommendations);
        }
      }

      // 2. Get saved plans
      const plansRes = await fetch('/api/saved-plans');
      if (plansRes.ok) {
        const plans = await plansRes.json();
        setSavedPlans(plans);
      }

      // 3. Get tasks
      const tasksRes = await fetch('/api/tasks');
      if (tasksRes.ok) {
        const allTasks = await tasksRes.json();
        setTasks(allTasks);
      }

      // 4. Get reminders
      const remindersRes = await fetch('/api/reminders');
      if (remindersRes.ok) {
        const allReminders = await remindersRes.json();
        setReminders(allReminders);
      }
    } catch (err) {
      console.error('Error fetching data from database API:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---- Profile Actions ----
  const setUserProfile = async (newProfile) => {
    try {
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProfile),
      });
      if (res.ok) {
        const savedProfile = await res.json();
        setUserProfileState(savedProfile);
        // Calculate matches
        const recommendations = getRecommendations(savedProfile);
        setLastResultsState(recommendations);
      }
    } catch (err) {
      console.error('Error saving profile:', err);
    }
  };

  const setLastResults = (results) => {
    setLastResultsState(results);
  };

  // ---- Plan Actions ----
  const savePlan = async (plan) => {
    try {
      const res = await fetch('/api/saved-plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(plan),
      });
      if (res.ok) {
        setSavedPlans((prev) => {
          if (prev.some((p) => p.id === plan.id)) return prev;
          return [...prev, { ...plan, savedAt: new Date().toISOString() }];
        });
      }
    } catch (err) {
      console.error('Error saving plan to DB:', err);
    }
  };

  const removeSavedPlan = async (planId) => {
    try {
      const res = await fetch(`/api/saved-plans/${planId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setSavedPlans((prev) => prev.filter((p) => p.id !== planId));
      }
    } catch (err) {
      console.error('Error removing plan from DB:', err);
    }
  };

  const isPlanSaved = useCallback(
    (planId) => {
      return savedPlans.some((p) => p.id === planId);
    },
    [savedPlans]
  );

  // ---- Task Actions ----
  const addTask = async (task) => {
    const newTask = {
      id: Date.now().toString(),
      text: task.text,
      category: task.category || 'General',
      priority: task.priority || 'medium',
      dueDate: task.dueDate || null,
      completed: false,
    };

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      if (res.ok) {
        setTasks((prev) => [newTask, ...prev]);
      }
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const toggleTask = async (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const nextCompleted = !task.completed;

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: nextCompleted }),
      });
      if (res.ok) {
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, completed: nextCompleted } : t))
        );
      }
    } catch (err) {
      console.error('Error toggling task:', err);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
      }
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const updateTask = async (taskId, updates) => {
    // Basic updating endpoint wrapper
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, ...updates } : t))
        );
      }
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  // ---- Reminder Actions ----
  const addReminder = async (reminder) => {
    const newReminder = {
      id: Date.now().toString(),
      planName: reminder.planName,
      amount: reminder.amount,
      dueDate: reminder.dueDate,
      frequency: reminder.frequency || 'monthly',
      notes: reminder.notes || '',
      isPaid: false,
    };

    try {
      const res = await fetch('/api/reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReminder),
      });
      if (res.ok) {
        setReminders((prev) => [newReminder, ...prev]);
      }
    } catch (err) {
      console.error('Error adding reminder:', err);
    }
  };

  const toggleReminder = async (reminderId) => {
    const reminder = reminders.find((r) => r.id === reminderId);
    if (!reminder) return;

    const nextPaid = !reminder.isPaid;

    try {
      const res = await fetch(`/api/reminders/${reminderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPaid: nextPaid }),
      });
      if (res.ok) {
        setReminders((prev) =>
          prev.map((r) => (r.id === reminderId ? { ...r, isPaid: nextPaid } : r))
        );
      }
    } catch (err) {
      console.error('Error toggling reminder:', err);
    }
  };

  const deleteReminder = async (reminderId) => {
    try {
      const res = await fetch(`/api/reminders/${reminderId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setReminders((prev) => prev.filter((r) => r.id !== reminderId));
      }
    } catch (err) {
      console.error('Error deleting reminder:', err);
    }
  };

  // ---- Pomodoro Actions ----
  const recordPomodoroSession = useCallback(() => {
    setPomodoroHistory((prev) => {
      const today = new Date().toDateString();
      const isToday = prev.lastSessionDate === today;
      return {
        totalSessions: prev.totalSessions + 1,
        totalMinutes: prev.totalMinutes + 25,
        todaySessions: isToday ? prev.todaySessions + 1 : 1,
        lastSessionDate: today,
      };
    });
  }, []);

  const value = {
    // Profile
    userProfile,
    setUserProfile,
    // Plans
    savedPlans,
    savePlan,
    removeSavedPlan,
    isPlanSaved,
    // Results
    lastResults,
    setLastResults,
    // Tasks
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    // Reminders
    reminders,
    addReminder,
    toggleReminder,
    deleteReminder,
    // Pomodoro
    pomodoroHistory,
    recordPomodoroSession,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

export default AppContext;
