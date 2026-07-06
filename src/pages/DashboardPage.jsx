import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import {
  Shield,
  Sparkles,
  Bookmark,
  CheckSquare,
  Bell,
  Clock,
  IndianRupee,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

const DashboardPage = () => {
  const { savedPlans, tasks, reminders, pomodoroHistory } = useApp();

  // Tasks stats
  const pendingTasks = useMemo(() => tasks.filter((t) => !t.completed), [tasks]);
  
  // Reminders stats
  const unpaidReminders = useMemo(() => {
    return reminders
      .filter((r) => !r.isPaid)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }, [reminders]);

  const totalUpcomingPremium = useMemo(() => {
    return unpaidReminders.reduce((sum, r) => sum + r.amount, 0);
  }, [unpaidReminders]);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 min-h-screen space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-black text-white">Financial Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">
            Review your saved insurance matches, tasks, and upcoming premium deadlines.
          </p>
        </div>
        <Link to="/advisor">
          <Button className="flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5" />
            Launch AI Advisor
          </Button>
        </Link>
      </div>

      {/* Grid of counter cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Saved Plans */}
        <Card className="flex items-center justify-between border border-slate-800">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Saved Policies</p>
            <h3 className="text-3xl font-display font-bold text-white">{savedPlans.length}</h3>
          </div>
          <div className="h-10 w-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
            <Bookmark className="h-5 w-5" />
          </div>
        </Card>

        {/* Pending Tasks */}
        <Card className="flex items-center justify-between border border-slate-800">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Pending Tasks</p>
            <h3 className="text-3xl font-display font-bold text-white">{pendingTasks.length}</h3>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckSquare className="h-5 w-5" />
          </div>
        </Card>

        {/* Upcoming Premium total */}
        <Card className="flex items-center justify-between border border-slate-800">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Upcoming Premiums</p>
            <h3 className="text-3xl font-display font-bold text-white flex items-center gap-0.5">
              <IndianRupee className="h-5 w-5" />
              {totalUpcomingPremium.toLocaleString('en-IN')}
            </h3>
          </div>
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Bell className="h-5 w-5" />
          </div>
        </Card>

        {/* Pomodoro hours / sessions */}
        <Card className="flex items-center justify-between border border-slate-800">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Focus Time</p>
            <h3 className="text-3xl font-display font-bold text-white">
              {pomodoroHistory.totalMinutes || 0}m
            </h3>
          </div>
          <div className="h-10 w-10 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center text-accent-400">
            <Clock className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left main: list of saved policies */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-slate-800 flex flex-col justify-start min-h-[300px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Saved Policies</h2>
              <Link to="/plans" className="text-brand-400 hover:text-brand-300 text-xs font-bold flex items-center gap-1">
                Browse Library <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            {savedPlans.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-500 py-12">
                <Bookmark className="h-12 w-12 opacity-30 mb-3" />
                <p className="text-sm">No insurance plans saved yet.</p>
                <Link to="/plans" className="mt-4">
                  <Button variant="secondary" size="sm">Explore Plans</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {savedPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="p-4 rounded-xl border border-slate-800 bg-surface-900/60 flex items-center justify-between hover:border-slate-700 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{plan.name}</h4>
                        <p className="text-xs text-slate-500">{plan.provider}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <span className="text-xs text-slate-500 font-semibold block uppercase">Monthly Est.</span>
                        <span className="text-sm font-bold text-white flex items-center gap-0.5 justify-end">
                          <IndianRupee className="h-3 w-3" />
                          {plan.monthlyPremium.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <Link to={`/plan/${plan.id}`}>
                        <Button variant="secondary" size="sm">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right sidebar: upcoming payment reminders & productivity quicklinks */}
        <div className="space-y-6">
          {/* Unpaid Reminders list */}
          <Card className="border border-slate-800 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Upcoming Payments</h3>
              <Link to="/productivity" className="text-brand-400 hover:text-brand-300 text-xs font-bold">
                Manage
              </Link>
            </div>

            {unpaidReminders.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <Bell className="h-8 w-8 mx-auto opacity-30 mb-2" />
                <p className="text-xs">No pending payment dates.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {unpaidReminders.slice(0, 3).map((rem) => {
                  const today = new Date();
                  today.setHours(0,0,0,0);
                  const due = new Date(rem.dueDate);
                  due.setHours(0,0,0,0);
                  const daysLeft = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
                  const isOverdue = daysLeft < 0;

                  return (
                    <div
                      key={rem.id}
                      className="p-3 rounded-lg border border-slate-800/80 bg-surface-900/40 space-y-1.5"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <span className="text-xs font-bold text-white truncate">{rem.planName}</span>
                        <span className="text-xs font-bold text-brand-400 flex items-center flex-shrink-0">
                          <IndianRupee className="h-3 w-3" />
                          {rem.amount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-500">
                          Due: {new Date(rem.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </span>
                        <span className={isOverdue ? 'text-red-400 font-bold' : daysLeft <= 7 ? 'text-amber-400 font-bold' : 'text-slate-400'}>
                          {isOverdue ? 'Overdue' : daysLeft === 0 ? 'Due today' : `Due in ${daysLeft} days`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Quick stats tips */}
          <Card className="border border-slate-800 bg-gradient-to-br from-brand-950/10 to-transparent space-y-3 relative overflow-hidden">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-brand-400" />
              Wealth Dashboard Summary
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Use our AI match wizard at any time to discover updated coverage ratios when your financial situation or family members size expands.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
