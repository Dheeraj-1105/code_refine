import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug, ChevronDown, ChevronUp, Hash, Lightbulb, AlertCircle, List } from 'lucide-react';

function getSeverityStyle(severity) {
    switch (severity?.toLowerCase()) {
        case 'high': return { badge: 'severity-high', dot: 'bg-red-400', border: 'border-red-500/20', glow: 'hover:border-red-500/40' };
        case 'medium': return { badge: 'severity-medium', dot: 'bg-orange-400', border: 'border-orange-500/20', glow: 'hover:border-orange-500/40' };
        default: return { badge: 'severity-low', dot: 'bg-blue-400', border: 'border-blue-500/20', glow: 'hover:border-blue-500/40' };
    }
}

function IssueCard({ issue, index }) {
    const [expanded, setExpanded] = useState(false);
    const style = getSeverityStyle(issue.severity);

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className={`glass-card rounded-xl border ${style.border} ${style.glow} transition-colors duration-300 overflow-hidden`}
        >
            {/* Header */}
            <button
                className="w-full text-left p-4 flex items-start gap-3"
                onClick={() => setExpanded(!expanded)}
            >
                <div className={`w-2 h-2 rounded-full ${style.dot} mt-1.5 flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${style.badge}`}>
                            {issue.severity?.toUpperCase()}
                        </span>
                        {issue.line_number && issue.line_number !== '-' && (
                            <span className="flex items-center gap-1 text-xs text-slate-500">
                                <Hash size={10} />
                                Line {issue.line_number}
                            </span>
                        )}
                    </div>
                    <p className="text-sm font-medium text-slate-200 truncate">{issue.issue}</p>
                </div>
                <div className="flex-shrink-0 text-slate-500 mt-0.5">
                    {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
            </button>

            {/* Expanded content */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 pb-4 space-y-3 border-t border-white/5 pt-3">
                            {/* Explanation */}
                            <div className="flex gap-2">
                                <AlertCircle size={14} className="text-slate-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 mb-1">Explanation</p>
                                    <p className="text-sm text-slate-300 leading-relaxed">{issue.explanation}</p>
                                </div>
                            </div>

                            {/* Fix suggestion */}
                            {issue.fix_suggestion && (
                                <div className="flex gap-2">
                                    <Lightbulb size={14} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-semibold text-yellow-400/80 mb-1">Fix Suggestion</p>
                                        <p className="text-sm text-slate-300 leading-relaxed font-mono bg-white/5 rounded-lg px-3 py-2">
                                            {issue.fix_suggestion}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function IssuesPanel({ issues = [] }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card gradient-border rounded-2xl p-6 flex flex-col"
        >
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                    <Bug size={16} className="text-indigo-400" />
                    <h3 className="text-sm font-semibold text-slate-300">Detected Issues</h3>
                </div>
                <span className="text-xs text-slate-500 glass-card px-3 py-1 rounded-full">
                    {issues.length} issue{issues.length !== 1 ? 's' : ''}
                </span>
            </div>

            {issues.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                    <List size={32} className="mb-3 opacity-30" />
                    <p className="text-sm">No issues detected</p>
                </div>
            ) : (
                <div className="space-y-3 overflow-y-auto max-h-[500px] pr-1">
                    {issues.map((issue, i) => (
                        <IssueCard key={i} issue={issue} index={i} />
                    ))}
                </div>
            )}
        </motion.div>
    );
}
