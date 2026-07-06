import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Bell,
  BellOff,
  CheckCircle,
  Clock,
  AlertTriangle,
  IndianRupee,
  Calendar,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const FREQUENCIES = ['monthly', 'quarterly', 'half-yearly', 'annually'];

const PaymentReminders = () => {
  const { reminders, addReminder, toggleReminder, deleteReminder } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [planName, setPlanName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [frequency, setFrequency] = useState('monthly');
  const [notes, setNotes] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!planName.trim() || !amount || !dueDate) return;
    addReminder({
      planName: planName.trim(),
      amount: parseFloat(amount),
      dueDate,
      frequency,
      notes: notes.trim(),
    });
    setPlanName('');
    setAmount('');
    setDueDate('');
    setFrequency('monthly');
    setNotes('');
    setShowForm(false);
  };

  const getDaysUntil = (dateStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dateStr);
    due.setHours(0, 0, 0, 0);
    return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
  };

  const getStatusBadge = (reminder) => {
    if (reminder.isPaid) {
      return <Badge variant="success"><CheckCircle className="h-3 w-3" /> Paid</Badge>;
    }
    const days = getDaysUntil(reminder.dueDate);
    if (days < 0) {
      return <Badge variant="danger"><AlertTriangle className="h-3 w-3" /> Overdue</Badge>;
    }
    if (days <= 7) {
      return <Badge variant="warning"><Clock className="h-3 w-3" /> Due in {days}d</Badge>;
    }
    return <Badge variant="info"><Calendar className="h-3 w-3" /> {days} days</Badge>;
  };

  const sortedReminders = [...reminders].sort((a, b) => {
    if (a.isPaid && !b.isPaid) return 1;
    if (!a.isPaid && b.isPaid) return -1;
    return new Date(a.dueDate) - new Date(b.dueDate);
  });

  const totalUpcoming = reminders
    .filter(r => !r.isPaid)
    .reduce((sum, r) => sum + r.amount, 0);

  const overdueCount = reminders.filter(
    r => !r.isPaid && getDaysUntil(r.dueDate) < 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel-light rounded-xl p-4 border border-slate-800">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Upcoming Total</p>
          <p className="text-2xl font-display font-bold text-white mt-1 flex items-center gap-1">
            <IndianRupee className="h-5 w-5 text-brand-400" />
            {totalUpcoming.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="glass-panel-light rounded-xl p-4 border border-slate-800">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Overdue</p>
          <p className={`text-2xl font-display font-bold mt-1 ${overdueCount > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {overdueCount}
          </p>
        </div>
      </div>

      {/* Add Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowForm(!showForm)}
        className="w-full"
      >
        <Plus className="h-4 w-4" />
        Add Payment Reminder
      </Button>

      {/* Add Form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="glass-panel rounded-xl p-4 space-y-4 animate-slide-down border border-slate-700/50"
        >
          <input
            type="text"
            placeholder="Insurance Plan Name"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            className="glass-input w-full px-4 py-3 rounded-lg text-sm text-white placeholder-slate-500"
            required
            autoFocus
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1.5">Amount (₹)</label>
              <input
                type="number"
                placeholder="5000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="glass-input w-full px-3 py-2 rounded-lg text-sm text-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1.5">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="glass-input w-full px-3 py-2 rounded-lg text-sm text-white bg-surface-900"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1.5">Frequency</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="glass-input w-full px-3 py-2 rounded-lg text-sm text-white bg-surface-900"
              >
                {FREQUENCIES.map(f => (
                  <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <input
            type="text"
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="glass-input w-full px-4 py-2 rounded-lg text-sm text-white placeholder-slate-500"
          />

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Add Reminder
            </Button>
          </div>
        </form>
      )}

      {/* Reminders List */}
      <div className="space-y-2">
        {sortedReminders.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <BellOff className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No payment reminders yet</p>
          </div>
        ) : (
          sortedReminders.map((reminder) => {
            const days = getDaysUntil(reminder.dueDate);
            const isOverdue = !reminder.isPaid && days < 0;

            return (
              <div
                key={reminder.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all group ${
                  reminder.isPaid
                    ? 'bg-surface-900/50 border-slate-800/50'
                    : isOverdue
                    ? 'glass-panel-light border-red-500/20 bg-red-500/5'
                    : 'glass-panel-light border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Toggle Paid */}
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`flex-shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    reminder.isPaid
                      ? 'bg-emerald-500 border-emerald-500'
                      : 'border-slate-600 hover:border-brand-500'
                  }`}
                >
                  {reminder.isPaid && <CheckCircle className="h-3 w-3 text-white" />}
                </button>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold ${reminder.isPaid ? 'text-slate-500 line-through' : 'text-white'}`}>
                    {reminder.planName}
                  </p>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-brand-400 text-sm font-bold flex items-center gap-0.5">
                      <IndianRupee className="h-3 w-3" />
                      {reminder.amount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(reminder.dueDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <Badge variant="neutral">{reminder.frequency}</Badge>
                    {getStatusBadge(reminder)}
                  </div>
                  {reminder.notes && (
                    <p className="text-xs text-slate-500 mt-1">{reminder.notes}</p>
                  )}
                </div>

                {/* Delete */}
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="flex-shrink-0 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PaymentReminders;
