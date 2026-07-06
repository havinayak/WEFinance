import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import { CATEGORY_COLORS } from '../data/insurancePlans';
import {
  Sparkles,
  Award,
  AlertTriangle,
  Lightbulb,
  CheckCircle,
  XCircle,
  Bookmark,
  BookmarkCheck,
  Columns,
  ChevronRight,
  IndianRupee,
  RefreshCw,
} from 'lucide-react';

const ResultsPage = () => {
  const navigate = useNavigate();
  const {
    lastResults,
    userProfile,
    savePlan,
    removeSavedPlan,
    isPlanSaved,
    addReminder,
  } = useApp();

  const [compareIds, setCompareIds] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  if (!lastResults || lastResults.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-16 text-center space-y-6 min-h-screen flex flex-col justify-center items-center">
        <AlertTriangle className="h-16 w-16 text-amber-400 animate-pulse-soft" />
        <h2 className="text-2xl font-display font-bold text-white">No Advisor Results Found</h2>
        <p className="text-slate-400 max-w-sm mx-auto">
          Please run the AI Advisor questionnaire first to calculate your policy recommendation profile.
        </p>
        <Link to="/advisor">
          <Button size="lg">Run AI Advisor</Button>
        </Link>
      </div>
    );
  }

  const topMatch = lastResults[0];
  const remainingMatches = lastResults.slice(1, 6);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 plans at a time.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleSaveToggle = (plan) => {
    if (isPlanSaved(plan.id)) {
      removeSavedPlan(plan.id);
    } else {
      savePlan(plan);
      // Automatically add a premium payment reminder
      addReminder({
        planName: plan.name,
        amount: plan.monthlyPremium,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        frequency: 'monthly',
        notes: `Premium payment for saved plan ${plan.name}`,
      });
    }
  };

  const handleOpenCompare = () => {
    if (compareIds.length < 2) {
      alert('Select at least 2 plans to compare.');
      return;
    }
    setIsCompareModalOpen(true);
  };

  const getComparePlans = () => {
    return lastResults.filter((r) => compareIds.includes(r.plan.id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 min-h-screen space-y-10 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-black text-white">Recommendation Results</h1>
          <p className="text-sm text-slate-400 mt-1">
            Based on the details submitted, here are your best-fit insurance options.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {compareIds.length >= 2 && (
            <Button variant="outline" size="sm" onClick={handleOpenCompare}>
              <Columns className="h-4 w-4" />
              Compare ({compareIds.length})
            </Button>
          )}

          <Link to="/advisor">
            <Button variant="secondary" size="sm">
              <RefreshCw className="h-4 w-4" />
              Recalculate
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero: Top recommendation card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-brand-500/30 bg-gradient-to-br from-brand-950/20 to-surface-900 shadow-glow-brand flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6">
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-400 flex items-center gap-1.5 mb-1.5">
                  <Award className="h-4 w-4" />
                  Top Match Selection
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                  {topMatch.plan.name}
                </h2>
                <p className="text-sm text-slate-400 mt-0.5">{topMatch.plan.provider}</p>
              </div>

              <div className="text-right">
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-brand-500/10 border border-brand-500/20 font-display font-black text-2xl text-brand-400 w-16 h-16 shadow-lg shadow-brand-500/5">
                  {topMatch.matchPercentage}%
                </div>
                <span className="block text-slate-500 text-xs mt-1 font-semibold uppercase tracking-wider">
                  Match Score
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {topMatch.plan.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-panel-light rounded-xl p-4 border border-slate-800 flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-400">
                  <IndianRupee className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs font-semibold block uppercase tracking-wider">
                    Monthly Premium (Est.)
                  </span>
                  <span className="text-lg font-bold text-white">
                    ₹{topMatch.estimatedMonthlyPremium.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="glass-panel-light rounded-xl p-4 border border-slate-800 flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs font-semibold block uppercase tracking-wider">
                    Coverage Base
                  </span>
                  <span className="text-lg font-bold text-white">
                    ₹{(topMatch.plan.coverageAmount / 100000).toFixed(0)} Lakh
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Matching Rationale
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {topMatch.reasons.map((r, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-6 border-t border-slate-800">
            <Button
              variant={isPlanSaved(topMatch.plan.id) ? 'outline' : 'primary'}
              size="md"
              onClick={() => handleSaveToggle(topMatch.plan)}
            >
              {isPlanSaved(topMatch.plan.id) ? (
                <>
                  <BookmarkCheck className="h-4.5 w-4.5" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="h-4.5 w-4.5" />
                  Save & Remind
                </>
              )}
            </Button>

            <Link to={`/plan/${topMatch.plan.id}`}>
              <Button variant="secondary" size="md">
                Detailed Analysis
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>

            <label className="flex items-center gap-2 cursor-pointer ml-auto text-xs font-bold text-slate-400">
              <input
                type="checkbox"
                checked={compareIds.includes(topMatch.plan.id)}
                onChange={() => toggleCompare(topMatch.plan.id)}
                className="rounded border-slate-700 text-brand-500 focus:ring-brand-500"
              />
              Select to Compare
            </label>
          </div>
        </Card>

        {/* Warnings & advisor tips */}
        <div className="space-y-6">
          {topMatch.warnings.length > 0 && (
            <Card className="border-red-500/20 bg-red-500/5 space-y-4">
              <h3 className="text-sm font-bold text-red-400 flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                Policy Exclusions & Caveats
              </h3>
              <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4">
                {topMatch.warnings.map((w, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {w}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card className="border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Lightbulb className="h-4 w-4 text-amber-400 flex-shrink-0" />
              Advisor Wellness Tips
            </h3>
            <ul className="text-xs text-slate-400 space-y-2 list-disc pl-4">
              <li>Review waiting periods for pre-existing illness closely before purchasing.</li>
              <li>A high claim settlement ratio ensures smoother process during emergency hospitalizations.</li>
              <li>Maintain healthy lifestyle choices to reduce future policy renewals and premium hikes.</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* Remaining Matches */}
      {remainingMatches.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-white">Alternative Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {remainingMatches.map((item) => {
              const colors = CATEGORY_COLORS[item.plan.category];
              const saved = isPlanSaved(item.plan.id);

              return (
                <Card
                  key={item.plan.id}
                  className="border-slate-800 bg-surface-900/60 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <Badge variant={colors.bg.includes('emerald') ? 'success' : colors.bg.includes('rose') ? 'danger' : colors.bg.includes('amber') ? 'warning' : 'info'}>
                          {item.plan.category}
                        </Badge>
                        <h4 className="text-lg font-bold text-white mt-1.5 leading-snug">
                          {item.plan.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">{item.plan.provider}</p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className="text-xl font-bold text-brand-400 block">
                          {item.matchPercentage}%
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                          Match Score
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-800">
                      <div>
                        <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                          Premium (Est.)
                        </span>
                        <span className="text-sm font-bold text-white">
                          ₹{item.estimatedMonthlyPremium.toLocaleString('en-IN')}/m
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                          Sum Insured
                        </span>
                        <span className="text-sm font-bold text-white">
                          ₹{(item.plan.coverageAmount / 100000).toFixed(0)} Lakh
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      {item.reasons.slice(0, 2).map((r, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-400">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="truncate">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800 mt-2">
                    <Button variant="ghost" size="sm" onClick={() => handleSaveToggle(item.plan)}>
                      {saved ? (
                        <BookmarkCheck className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </Button>

                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-1.5 cursor-pointer text-xs text-slate-500 hover:text-slate-300">
                        <input
                          type="checkbox"
                          checked={compareIds.includes(item.plan.id)}
                          onChange={() => toggleCompare(item.plan.id)}
                          className="rounded border-slate-700 text-brand-500 focus:ring-brand-500"
                        />
                        Compare
                      </label>
                      <Link to={`/plan/${item.plan.id}`}>
                        <Button variant="secondary" size="sm">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Comparison Matrix Modal */}
      <Modal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        title="Side-by-Side Policy Comparison"
        size="xl"
      >
        <div className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase">Metric</th>
                  {getComparePlans().map(({ plan, matchPercentage }) => (
                    <th key={plan.id} className="py-3 px-4 min-w-[180px]">
                      <h4 className="font-bold text-white text-sm leading-tight">{plan.name}</h4>
                      <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{plan.provider}</p>
                      <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-400">
                        <Sparkles className="h-3 w-3" />
                        {matchPercentage}% Match
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40 text-xs">
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium">Monthly Premium</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4 font-bold text-white">
                      ₹{plan.monthlyPremium.toLocaleString('en-IN')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium">Coverage Base</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4 font-bold text-emerald-400">
                      ₹{(plan.coverageAmount / 100000).toFixed(0)} Lakh
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium">Category</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4 text-slate-300">
                      {plan.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium">Claim Settlement Ratio</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4 text-slate-300 font-bold">
                      {plan.claimSettlement}%
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium">Pre-existing Wait Period</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4 text-slate-300">
                      {plan.preExistingCover ? `${plan.preExistingWaitYears} Years` : 'No Cover'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium">Maternity Cover</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4">
                      {plan.maternityCover ? (
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-400 font-medium valign-top">Key Exclusions</td>
                  {getComparePlans().map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-4 text-slate-400 leading-normal">
                      <ul className="list-disc pl-4 space-y-1">
                        {plan.exclusions.slice(0, 2).map((ex, i) => (
                          <li key={i}>{ex}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-800">
            <Button variant="secondary" size="sm" onClick={() => setIsCompareModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ResultsPage;
