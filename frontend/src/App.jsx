import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import CodeInputPanel from './components/CodeInputPanel';
import ResultsDashboard from './components/ResultsDashboard';
import { analyzeCode } from './api/analyze';
import { AlertCircle, X } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (code, language) => {
    if (!code?.trim()) {
      setError('Please enter some code to analyze.');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await analyzeCode(code, language);
      if (response?.status === 'success' && response?.data) {
        setResults(response.data);
        // Scroll to results
        setTimeout(() => {
          document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        setError('Unexpected response format from server.');
      }
    } catch (err) {
      const msg = err?.response?.data?.detail
        || err?.response?.data?.message
        || err?.message
        || 'Failed to connect to the analysis server. Make sure the backend is running at http://127.0.0.1:8000';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen mesh-bg flex flex-col">
      <Header />

      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-6 py-8 space-y-8">
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-1.5 rounded-full text-xs text-indigo-400 border border-indigo-500/20 mb-2">
            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
            AI-Powered Code Analysis
          </div>
          <h2 className="text-4xl font-bold text-gradient">
            Analyze Your Code
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            Paste your code below and get instant AI-powered insights on quality, security, performance, and optimization.
          </p>
        </motion.div>

        {/* Error toast */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="flex items-start gap-3 glass-card rounded-xl px-5 py-4 border border-red-500/30 bg-red-500/5"
            >
              <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-300 flex-1">{error}</p>
              <button
                onClick={() => setError(null)}
                className="text-slate-500 hover:text-white transition-colors flex-shrink-0"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Code Input */}
        <CodeInputPanel onAnalyze={handleAnalyze} loading={loading} />

        {/* Loading overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card gradient-border rounded-2xl p-12 flex flex-col items-center gap-6"
            >
              {/* Animated rings */}
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-2 border-indigo-500/30 animate-ping" />
                <div className="absolute inset-2 rounded-full border-2 border-purple-500/40 animate-ping" style={{ animationDelay: '0.2s' }} />
                <div className="absolute inset-4 rounded-full border-2 border-cyan-500/50 animate-ping" style={{ animationDelay: '0.4s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 animate-pulse" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-slate-200">Analyzing your code...</p>
                <p className="text-sm text-slate-500 mt-1">AI is reviewing quality, security, and performance</p>
              </div>
              {/* Progress dots */}
              <div className="flex gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-indigo-500"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {results && !loading && (
            <div id="results-section">
              <ResultsDashboard data={results} />
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-4 text-center">
        <p className="text-xs text-slate-600">
          CodeRefine AI · Built with React, Monaco Editor & Framer Motion ·{' '}
          <span className="text-indigo-500/60">Final Year Project Demo</span>
        </p>
      </footer>
    </div>
  );
}
