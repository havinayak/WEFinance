import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, LayoutGrid, Timer, CheckCircle, ArrowRight, Zap, Play } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LandingPage = () => {
  return (
    <div className="relative gradient-bg-hero min-h-screen pt-24 pb-16 flex flex-col justify-between overflow-x-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '2s' }} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto space-y-8 py-12 md:py-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-brand-300 animate-pulse-soft">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Personalized Advising
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-white leading-tight">
            Secure Your Future with <br />
            <span className="gradient-text animate-gradient bg-gradient-to-r from-brand-400 via-accent-400 to-emerald-400">
              Intelligent Decisions
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            WEFinance-AI analyzes your personal details, budget, and family size to instantly recommend the best insurance plans. Fast, neutral, and designed around your financial goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/advisor">
              <Button size="lg" className="w-full sm:w-auto">
                Find Best Policy
                <Sparkles className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/plans">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Browse All Plans
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 stagger-children">
          <Card hover glow="brand" className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">AI-Driven Recommendations</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Answer a few quick questions about your health, family, and financials to get matching scores for top policies instantly.
              </p>
            </div>
            <div className="pt-6">
              <Link to="/advisor" className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1">
                Start Questionnaire <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </Card>

          <Card hover glow="accent" className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center text-accent-400">
                <LayoutGrid className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Compare & Analyze</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Compare multiple plans side-by-side. Understand waiting periods, critical exclusions, and claim ratios in straightforward language.
              </p>
            </div>
            <div className="pt-6">
              <Link to="/plans" className="text-xs font-bold text-accent-400 hover:text-accent-300 flex items-center gap-1">
                View Policy Library <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </Card>

          <Card hover glow="emerald" className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Timer className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Goal & Task Tracker</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Stay organized with built-in productivity tools: a Pomodoro timer, task manager, and smart premium payment reminders.
              </p>
            </div>
            <div className="pt-6">
              <Link to="/productivity" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                Explore Productivity Tool <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </Card>
        </div>

        {/* How it Works */}
        <div className="py-16 border-t border-slate-900">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-bold text-white">How WEFinance-AI Works</h2>
            <p className="text-sm text-slate-400 mt-2">Get matched with your ideal policy in under three minutes</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold mx-auto text-lg">1</div>
              <h4 className="text-lg font-bold text-white">Enter Your Profile</h4>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">Fill in basic details like age, budget, family scope, and health history in our fast, secure wizard.</p>
            </div>
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-accent-500/10 border border-accent-500/20 flex items-center justify-center text-accent-400 font-bold mx-auto text-lg">2</div>
              <h4 className="text-lg font-bold text-white">Run AI Matcher</h4>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">Our local recommendation system calculates matching scores against 20 premium Indian policies.</p>
            </div>
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold mx-auto text-lg">3</div>
              <h4 className="text-lg font-bold text-white">Compare & Track</h4>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">Select matching options, review custom warnings, save policies, and create automatic reminders.</p>
            </div>
          </div>
        </div>

        {/* Benefits Checklist */}
        <div className="py-12 border-t border-slate-900 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">Neutral, Private, Secure</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We do not sell your data or act on commissions. Everything runs locally inside your browser, meaning total privacy and completely neutral suggestions based solely on your profiles.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                '100% Client-Side Engine',
                'No registration required',
                'Wide product catalog',
                'No hidden broker bias',
                'Interactive premium calc',
                'Integrated goal tools',
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden glass-panel border border-slate-800 p-8 flex flex-col justify-center items-center h-64 shadow-glow-brand">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/5 to-accent-500/5" />
            <Shield className="h-16 w-16 text-brand-400 animate-float" />
            <div className="text-center mt-4 z-10">
              <p className="text-lg font-bold text-white">Ready to secure your peace of mind?</p>
              <p className="text-xs text-slate-400 mt-1">Get custom advice tailormade for you</p>
              <Link to="/advisor" className="inline-block mt-4">
                <Button size="md">
                  Launch AI Advisor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
