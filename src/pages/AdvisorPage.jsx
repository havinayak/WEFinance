import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getRecommendations } from '../engine/recommendationEngine';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import {
  User,
  HeartPulse,
  Coins,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const WIZARD_STEPS = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Health Profile', icon: HeartPulse },
  { id: 3, title: 'Financial Scope', icon: Coins },
  { id: 4, title: 'Insurance Needs', icon: ShieldAlert },
];

const PRE_EXISTING_OPTIONS = [
  'Asthma',
  'Diabetes',
  'Hypertension',
  'Heart Disease',
  'Thyroid',
  'Kidney Ailment',
  'None',
];

const PRIORITY_FEATURES_OPTIONS = [
  'No Room Rent Cap',
  'Cashless Coverage',
  'Maternity Coverage',
  'Critical Illness Rider',
  'Accidental Death Benefit',
  'No Claim Bonus',
];

const INSURANCE_TYPES_OPTIONS = [
  { id: 'health', label: 'Health Insurance', desc: 'Medical expense coverage' },
  { id: 'term life', label: 'Term Life Insurance', desc: 'High payout protection' },
  { id: 'accident', label: 'Accident Insurance', desc: 'Disability & accidental cover' },
  { id: 'critical illness', label: 'Critical Illness', desc: 'Severe ailment payout' },
  { id: 'family floater', label: 'Family Floater', desc: 'Single cover for whole family' },
];

const AdvisorPage = () => {
  const navigate = useNavigate();
  const { userProfile, setUserProfile, setLastResults } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(userProfile);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateForm = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const togglePreExisting = (item) => {
    const prev = formData.preExisting || [];
    let updated;
    if (item === 'None') {
      updated = ['None'];
    } else {
      updated = prev.filter((i) => i !== 'None');
      if (updated.includes(item)) {
        updated = updated.filter((i) => i !== item);
      } else {
        updated = [...updated, item];
      }
    }
    updateForm({ preExisting: updated });
  };

  const togglePriorityFeature = (feature) => {
    const prev = formData.priorityFeatures || [];
    let updated;
    if (prev.includes(feature)) {
      updated = prev.filter((f) => f !== feature);
    } else {
      updated = [...prev, feature];
    }
    updateForm({ priorityFeatures: updated });
  };

  const toggleInsuranceType = (typeId) => {
    const prev = formData.insuranceTypes || [];
    let updated;
    if (prev.includes(typeId)) {
      updated = prev.filter((t) => t !== typeId);
    } else {
      updated = [...prev, typeId];
    }
    updateForm({ insuranceTypes: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save profile to context/localStorage
    setUserProfile(formData);

    // Run Advisor match engine
    setTimeout(() => {
      const results = getRecommendations(formData);
      setLastResults(results);
      setIsSubmitting(false);
      navigate('/results');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pt-24 pb-16 min-h-screen flex flex-col gap-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-white flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-brand-400" />
          AI Insurance Advisor
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Provide your profile details below. The advisor will match and score policies instantly.
        </p>
      </div>

      {/* Progress Wizard */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3 w-full md:w-auto">
          {WIZARD_STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;

            return (
              <React.Fragment key={step.id}>
                <div className="flex items-center gap-2">
                  <div
                    className={`wizard-step-indicator ${
                      isActive
                        ? 'active'
                        : isCompleted
                        ? 'completed'
                        : 'pending'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : step.id}
                  </div>
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider hidden sm:inline ${
                      isActive ? 'text-brand-400' : 'text-slate-500'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {step.id < 4 && (
                  <div className="hidden sm:block w-8 h-px bg-slate-800" />
                )}
              </React.Fragment>
            );
          })}
        </div>
        <ProgressBar
          value={currentStep}
          max={4}
          color="brand"
          className="w-full md:w-48"
          size="sm"
        />
      </div>

      {/* Form Area */}
      <Card className="border border-slate-800">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="h-5 w-5 text-brand-400" />
                Personal Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                    Age (Years)
                  </label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    required
                    placeholder="30"
                    value={formData.age}
                    onChange={(e) => updateForm({ age: parseInt(e.target.value) || '' })}
                    className="glass-input w-full px-4 py-3 rounded-xl text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                    Gender
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => updateForm({ gender: e.target.value })}
                    className="glass-input w-full px-4 py-3 rounded-xl text-white text-sm bg-surface-900"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                    Occupation Category
                  </label>
                  <select
                    value={formData.occupation}
                    onChange={(e) => updateForm({ occupation: e.target.value })}
                    className="glass-input w-full px-4 py-3 rounded-xl text-white text-sm bg-surface-900"
                    required
                  >
                    <option value="">Select Occupation</option>
                    <option value="salaried">Salaried Corporate</option>
                    <option value="self-employed">Self Employed / Business</option>
                    <option value="government">Government Employee</option>
                    <option value="retired">Retired</option>
                    <option value="student">Student</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                    Family Size (To Cover)
                  </label>
                  <select
                    value={formData.familySize}
                    onChange={(e) => updateForm({ familySize: parseInt(e.target.value) })}
                    className="glass-input w-full px-4 py-3 rounded-xl text-white text-sm bg-surface-900"
                    required
                  >
                    <option value={1}>1 (Self Only)</option>
                    <option value={2}>2 (Self & Spouse)</option>
                    <option value={3}>3 (Self, Spouse & 1 Child)</option>
                    <option value={4}>4 (Self, Spouse & 2 Children)</option>
                    <option value={5}>5+ (Extended Family/Parents)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Health Profile */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-emerald-400" />
                Health Profile & Lifestyle
              </h3>

              <div className="space-y-4">
                <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                  Overall Health Status
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['excellent', 'good', 'fair', 'poor'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateForm({ healthStatus: status })}
                      className={`px-4 py-3 rounded-xl border text-sm font-semibold capitalize transition-all ${
                        formData.healthStatus === status
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-lg shadow-emerald-500/5'
                          : 'glass-panel border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-3">
                  Pre-existing Conditions / Medical History
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRE_EXISTING_OPTIONS.map((item) => {
                    const isSelected = (formData.preExisting || []).includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => togglePreExisting(item)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-brand-500/20 border-brand-500 text-brand-400'
                            : 'bg-surface-850 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => updateForm({ smoker: !formData.smoker })}
                  className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-24 ${
                    formData.smoker
                      ? 'bg-red-500/10 border-red-500 text-red-400 shadow-lg'
                      : 'glass-panel border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs uppercase font-bold tracking-wider">Tobacco / Smoking</span>
                  <span className="text-sm font-bold text-white mt-1">
                    {formData.smoker ? 'Yes, I consume tobacco' : 'No, non-smoker'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateForm({ drinker: !formData.drinker })}
                  className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-24 ${
                    formData.drinker
                      ? 'bg-brand-500/10 border-brand-500 text-brand-400 shadow-lg'
                      : 'glass-panel border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs uppercase font-bold tracking-wider">Alcohol Usage</span>
                  <span className="text-sm font-bold text-white mt-1">
                    {formData.drinker ? 'Regular/Occasional' : 'Non-drinker'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Financial Details */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Coins className="h-5 w-5 text-amber-400" />
                Financial Capacity
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider">
                    Annual Gross Income (₹)
                  </label>
                  <span className="text-sm font-bold text-brand-400">
                    ₹{formData.annualIncome ? formData.annualIncome.toLocaleString('en-IN') : '0'}
                  </span>
                </div>
                <input
                  type="range"
                  min="200000"
                  max="5000000"
                  step="50000"
                  value={formData.annualIncome || 500000}
                  onChange={(e) => updateForm({ annualIncome: parseInt(e.target.value) })}
                  className="w-full h-2 bg-surface-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="flex justify-between text-xs text-slate-600">
                  <span>₹2 Lakh</span>
                  <span>₹25 Lakh</span>
                  <span>₹50 Lakh+</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                    Monthly Insurance Budget (₹)
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="100000"
                    required
                    placeholder="1500"
                    value={formData.budget}
                    onChange={(e) => updateForm({ budget: parseInt(e.target.value) || '' })}
                    className="glass-input w-full px-4 py-3 rounded-xl text-white text-sm"
                  />
                  <span className="text-xs text-slate-500 mt-1.5 block">
                    Ideal recommendation matches will prioritize premiums below this threshold.
                  </span>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                    Existing Active Insurance Coverage (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.existingCoverage}
                    onChange={(e) => updateForm({ existingCoverage: parseInt(e.target.value) || '' })}
                    className="glass-input w-full px-4 py-3 rounded-xl text-white text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Insurance Needs */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-accent-400" />
                Define Insurance Needs
              </h3>

              <div className="space-y-3">
                <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Select Desired Insurance Categories (Multi-select)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INSURANCE_TYPES_OPTIONS.map((type) => {
                    const isSelected = (formData.insuranceTypes || []).includes(type.id);
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => toggleInsuranceType(type.id)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-accent-500/10 border-accent-500 text-accent-400 shadow-lg shadow-accent-500/5'
                            : 'glass-panel border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <p className="text-sm font-bold text-white">{type.label}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{type.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-3">
                  Prioritized Features (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRIORITY_FEATURES_OPTIONS.map((feat) => {
                    const isSelected = (formData.priorityFeatures || []).includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => togglePriorityFeature(feat)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-brand-500/20 border-brand-500 text-brand-400'
                            : 'bg-surface-850 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        {feat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Controls Bar */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-800/80">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handlePrev}
              disabled={currentStep === 1 || isSubmitting}
              className={`${currentStep === 1 ? 'opacity-0 pointer-events-none' : ''}`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            {currentStep < 4 ? (
              <Button type="button" variant="primary" size="md" onClick={handleNext}>
                Next Step
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" variant="success" size="lg" loading={isSubmitting}>
                Find Recommendations
                <Sparkles className="h-5 w-5" />
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AdvisorPage;
