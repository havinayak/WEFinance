import React, { useState } from 'react';
import Card from '../components/ui/Card';
import PomodoroTimer from '../components/productivity/PomodoroTimer';
import TaskManager from '../components/productivity/TaskManager';
import PaymentReminders from '../components/productivity/PaymentReminders';
import { Timer, CheckSquare, Bell, Sparkles } from 'lucide-react';

const ProductivityPage = () => {
  const [activeTab, setActiveTab] = useState('pomodoro');

  const tabs = [
    { id: 'pomodoro', label: 'Pomodoro Timer', icon: Timer },
    { id: 'tasks', label: 'Task Manager', icon: CheckSquare },
    { id: 'reminders', label: 'Premium Reminders', icon: Bell },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 pt-24 pb-16 min-h-screen space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-black text-white flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-brand-400" />
          Productivity Workspace
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Stay on top of your financial tasks, focus goals, and premium schedules.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold uppercase tracking-wider transition-all border-b-2 -mb-px cursor-pointer ${
                isActive
                  ? 'border-brand-500 text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-white hover:border-slate-800'
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Workspace Panel */}
      <Card className="border border-slate-800 p-6 md:p-8 min-h-[480px] flex flex-col justify-start">
        {activeTab === 'pomodoro' && (
          <div className="max-w-md mx-auto w-full py-4">
            <PomodoroTimer />
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="max-w-2xl mx-auto w-full">
            <TaskManager />
          </div>
        )}

        {activeTab === 'reminders' && (
          <div className="max-w-2xl mx-auto w-full">
            <PaymentReminders />
          </div>
        )}
      </Card>
    </div>
  );
};

export default ProductivityPage;
