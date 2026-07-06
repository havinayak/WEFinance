import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import insurancePlans, { CATEGORIES, CATEGORY_COLORS } from '../data/insurancePlans';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import {
  Search,
  Filter,
  Columns,
  ChevronRight,
  IndianRupee,
  ShieldAlert,
  Star,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';

const PlansPage = () => {
  const { savePlan, removeSavedPlan, isPlanSaved, addReminder } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxMonthlyPremium, setMaxMonthlyPremium] = useState(2000);
  const [minCoverage, setMinCoverage] = useState(0); // in lakhs

  // Unique providers
  const providers = useMemo(() => {
    return ['all', ...new Set(insurancePlans.map((p) => p.provider))];
  }, []);
  const [selectedProvider, setSelectedProvider] = useState('all');

  // Filter logic
  const filteredPlans = useMemo(() => {
    return insurancePlans.filter((plan) => {
      const matchesSearch =
        plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.provider.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory =
        selectedCategory === 'all' || plan.category === selectedCategory;
      
      const matchesProvider =
        selectedProvider === 'all' || plan.provider === selectedProvider;

      const matchesPremium = plan.monthlyPremium <= maxMonthlyPremium;

      const matchesCoverage = plan.coverageAmount >= minCoverage * 100000;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesProvider &&
        matchesPremium &&
        matchesCoverage
      );
    });
  }, [searchTerm, selectedCategory, selectedProvider, maxMonthlyPremium, minCoverage]);

  const handleSaveToggle = (plan) => {
    if (isPlanSaved(plan.id)) {
      removeSavedPlan(plan.id);
    } else {
      savePlan(plan);
      // Auto remind
      addReminder({
        planName: plan.name,
        amount: plan.monthlyPremium,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        frequency: 'monthly',
        notes: `Premium payment for saved plan ${plan.name}`,
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-24 pb-16 min-h-screen space-y-8 animate-fade-in">
      {/* Top Header */}
      <div>
        <h1 className="text-3xl font-display font-black text-white">Policy Library</h1>
        <p className="text-sm text-slate-400 mt-1">
          Explore and filter our full list of comprehensive Indian insurance plans.
        </p>
      </div>

      {/* Filter and search panel */}
      <Card className="border border-slate-800 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by policy name or provider..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white"
            />
          </div>

          {/* Category selection */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="glass-input w-full px-4 py-2.5 rounded-xl text-sm text-white bg-surface-900"
          >
            <option value="all">All Categories</option>
            {Object.values(CATEGORIES).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Provider selection */}
          <select
            value={selectedProvider}
            onChange={(e) => setSelectedProvider(e.target.value)}
            className="glass-input w-full px-4 py-2.5 rounded-xl text-sm text-white bg-surface-900"
          >
            <option value="all">All Providers</option>
            {providers.filter((p) => p !== 'all').map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 border-t border-slate-850">
          {/* Max Premium Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400 font-semibold uppercase">
              <span>Max Monthly Premium</span>
              <span className="text-white font-bold">
                ₹{maxMonthlyPremium.toLocaleString('en-IN')}/m
              </span>
            </div>
            <input
              type="range"
              min="150"
              max="3000"
              step="50"
              value={maxMonthlyPremium}
              onChange={(e) => setMaxMonthlyPremium(parseInt(e.target.value))}
              className="w-full h-1.5 bg-surface-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
            <div className="flex justify-between text-[10px] text-slate-600">
              <span>₹150</span>
              <span>₹1,500</span>
              <span>₹3,000+</span>
            </div>
          </div>

          {/* Min Coverage Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400 font-semibold uppercase">
              <span>Min Sum Insured (Coverage)</span>
              <span className="text-white font-bold">
                {minCoverage === 0 ? 'Any' : `₹${minCoverage} Lakh+`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={minCoverage}
              onChange={(e) => setMinCoverage(parseInt(e.target.value))}
              className="w-full h-1.5 bg-surface-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
            <div className="flex justify-between text-[10px] text-slate-600">
              <span>Any Sum Insured</span>
              <span>₹25 Lakh</span>
              <span>₹50 Lakh+</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Grid of Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlans.length === 0 ? (
          <div className="col-span-full text-center py-20 text-slate-500 space-y-4">
            <ShieldAlert className="h-12 w-12 mx-auto opacity-35" />
            <p className="text-sm">No plans match your current filter selections. Try relaxing search criteria.</p>
          </div>
        ) : (
          filteredPlans.map((plan) => {
            const colors = CATEGORY_COLORS[plan.category] || { bg: 'bg-slate-500/10', text: 'text-slate-400' };
            const saved = isPlanSaved(plan.id);

            return (
              <Card
                key={plan.id}
                className="border-slate-800 bg-surface-900/40 flex flex-col justify-between h-[360px]"
                hover
                glow="brand"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <Badge variant={colors.bg.includes('emerald') ? 'success' : colors.bg.includes('rose') ? 'danger' : colors.bg.includes('amber') ? 'warning' : 'info'}>
                        {plan.category}
                      </Badge>
                      <h3 className="text-lg font-bold text-white mt-1.5 leading-snug line-clamp-1">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{plan.provider}</p>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-400/5 px-2 py-1 rounded-lg border border-amber-400/10 flex-shrink-0">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      {plan.rating}
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 py-3 border-y border-slate-850">
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                        Premium (Monthly)
                      </span>
                      <span className="text-sm font-bold text-white flex items-center gap-0.5 mt-0.5">
                        <IndianRupee className="h-3.5 w-3.5" />
                        {plan.monthlyPremium.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                        Sum Insured
                      </span>
                      <span className="text-sm font-bold text-white mt-0.5">
                        ₹{(plan.coverageAmount / 100000).toFixed(0)} Lakh
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {plan.highlights.slice(0, 2).map((hl, i) => (
                      <div key={i} className="text-xs text-slate-500 flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500/60" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-850 mt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSaveToggle(plan)}
                    className="!px-2"
                  >
                    {saved ? (
                      <BookmarkCheck className="h-4.5 w-4.5 text-emerald-400" />
                    ) : (
                      <Bookmark className="h-4.5 w-4.5" />
                    )}
                  </Button>

                  <Link to={`/plan/${plan.id}`}>
                    <Button variant="secondary" size="sm">
                      Full Details
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PlansPage;
