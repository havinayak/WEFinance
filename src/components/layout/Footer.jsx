import React from 'react';
import { Shield, Github, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/50 bg-surface-950/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-display font-bold text-white">
                WEFinance<span className="gradient-text">-AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Your AI-powered insurance advisor. Get personalized recommendations, compare plans side-by-side, and stay on top of your financial goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Features</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">AI Advisor</li>
              <li className="hover:text-white transition-colors cursor-pointer">Plan Comparison</li>
              <li className="hover:text-white transition-colors cursor-pointer">Pomodoro Timer</li>
              <li className="hover:text-white transition-colors cursor-pointer">Payment Reminders</li>
            </ul>
          </div>

          {/* Insurance */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Insurance Types</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Health Insurance</li>
              <li className="hover:text-white transition-colors cursor-pointer">Term Life</li>
              <li className="hover:text-white transition-colors cursor-pointer">Accident Cover</li>
              <li className="hover:text-white transition-colors cursor-pointer">Critical Illness</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} WEFinance-AI. Built for educational purposes.
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-400" /> using React + TailwindCSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
