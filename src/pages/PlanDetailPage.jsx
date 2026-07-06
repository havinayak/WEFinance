import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getPlanById } from '../data/insurancePlans';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Star,
  CheckCircle2,
  XCircle,
  Clock,
  IndianRupee,
  Shield,
  HelpCircle,
} from 'lucide-react';

const PlanDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savePlan, removeSavedPlan, isPlanSaved, addReminder } = useApp();

  const plan = useMemo(() => getPlanById(id), [id]);

  const [selectedSumInsured, setSelectedSumInsured] = useState(
    plan ? plan.coverageAmount : 500000
  );
  const [selectedAge, setSelectedAge] = useState(30);

  if (!plan) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-16 text-center space-y-6 min-h-screen flex flex-col justify-center items-center">
        <h2 className="text-2xl font-display font-bold text-white">Policy Not Found</h2>
        <p className="text-slate-400">The requested policy details could not be loaded or doesn't exist.</p>
        <Link to="/plans">
          <Button size="md">Back to Plans</Button>
        </Link>
      </div>
    );
  }

  const saved = isPlanSaved(plan.id);

  const handleSaveToggle = () => {
    if (saved) {
      removeSavedPlan(plan.id);
    } else {
      savePlan(plan);
      // Auto remind
      addReminder({
        planName: plan.name,
        amount: computedMonthlyPremium,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        frequency: 'monthly',
        notes: `Premium payment for saved plan ${plan.name}`,
      });
    }
  };

  // Dynamic Premium Calculation Logic
  const computedMonthlyPremium = useMemo(() => {
    // Base premium from data
    const baseAmount = plan.monthlyPremium;
    const baseCoverage = plan.coverageAmount;

    // Sum Insured Scale Factor
    const coverageRatio = selectedSumInsured / baseCoverage;
    let coverageFactor = Math.pow(coverageRatio, 0.7); // Sub-linear scaling

    // Age Scale Factor
    let ageFactor = 1.0;
    if (selectedAge <= 25) ageFactor = 0.85;
    else if (selectedAge > 25 && selectedAge <= 35) ageFactor = 1.0;
    else if (selectedAge > 35 && selectedAge <= 45) ageFactor = 1.25;
    else if (selectedAge > 45 && selectedAge <= 55) ageFactor = 1.6;
    else ageFactor = 2.1;

    return Math.round(baseAmount * coverageFactor * ageFactor);
  }, [plan, selectedSumInsured, selectedAge]);

  return (
    <div className="max-w-5xl mx-auto px-4 pt-24 pb-16 min-h-screen space-y-8 animate-fade-in">
      {/* Back button */}
      <div>
        <Link
          to="/plans"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Policy Library
        </Link>
      </div>

      {/* Main Header / Banner */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-800 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="purple">{plan.category}</Badge>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/5 px-2 py-0.5 rounded-md border border-amber-400/10">
              <Star className="h-3 w-3 fill-amber-400" />
              {plan.rating}
            </div>
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight">
            {plan.name}
          </h1>
          <p className="text-slate-400 font-medium">{plan.provider}</p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant={saved ? 'outline' : 'primary'}
            size="md"
            onClick={handleSaveToggle}
          >
            {saved ? (
              <>
                <BookmarkCheck className="h-4.5 w-4.5" />
                Saved
              </>
            ) : (
              <>
                <Bookmark className="h-4.5 w-4.5" />
                Save Policy
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col: Details & list of features */}
        <div className="lg:col-span-2 space-y-8">
          {/* Features card */}
          <Card className="border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Shield className="h-5 w-5 text-brand-400" />
              Coverage Benefits
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
              {plan.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Exclusions and Caveats */}
          <Card className="border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-400" />
              Major Exclusions & Waiting Periods
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/5 border border-red-500/10">
                <Clock className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-red-400 uppercase tracking-wide">
                    Waiting Period
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {plan.waitingPeriod}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm text-slate-300 pl-1">
                {plan.exclusions.map((ex, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <XCircle className="h-4.5 w-4.5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Col: Premium calculator */}
        <div className="space-y-6">
          <Card className="border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Premium Calculator
            </h3>

            {/* Sum insured choice */}
            {plan.sumInsuredOptions && (
              <div className="space-y-2">
                <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Coverage Sum (Sum Insured)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {plan.sumInsuredOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedSumInsured(opt)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                        selectedSumInsured === opt
                          ? 'bg-brand-500/10 border-brand-500 text-brand-400'
                          : 'glass-panel border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      ₹{(opt / 100000).toFixed(0)} Lakh
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Age selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase">
                <span>Insured Member Age</span>
                <span className="text-white font-bold">{selectedAge} Years</span>
              </div>
              <input
                type="range"
                min={plan.ageRange.min}
                max={plan.ageRange.max}
                value={selectedAge}
                onChange={(e) => setSelectedAge(parseInt(e.target.value))}
                className="w-full h-1.5 bg-surface-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
              <div className="flex justify-between text-[10px] text-slate-600">
                <span>Min: {plan.ageRange.min}y</span>
                <span>Max: {plan.ageRange.max}y</span>
              </div>
            </div>

            {/* Estimated Premiums display */}
            <div className="pt-4 border-t border-slate-850 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-semibold uppercase">Monthly Premium</span>
                <span className="text-xl font-bold text-white flex items-center gap-0.5">
                  <IndianRupee className="h-4.5 w-4.5" />
                  {computedMonthlyPremium.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-semibold uppercase">Annual Premium</span>
                <span className="text-sm font-semibold text-slate-400">
                  ₹{(computedMonthlyPremium * 12).toLocaleString('en-IN')}/year
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-semibold uppercase">Claim Settlement Ratio</span>
                <span className="text-sm font-bold text-emerald-400">{plan.claimSettlement}%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PlanDetailPage;
