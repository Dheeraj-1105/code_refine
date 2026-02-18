import { motion } from 'framer-motion';
import ScoreCard from './ScoreCard';
import SeveritySummary from './SeveritySummary';
import MetricsSection from './MetricsSection';
import IssuesPanel from './IssuesPanel';
import OptimizedCodePanel from './OptimizedCodePanel';
import { CheckCircle2 } from 'lucide-react';

export default function ResultsDashboard({ data }) {
    if (!data) return null;

    const {
        overall_score,
        severity_summary,
        code_review,
        metrics,
        optimized_code,
        language,
    } = data;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
        >
            {/* Success banner */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 glass-card rounded-xl px-5 py-3 border border-emerald-500/20 bg-emerald-500/5"
            >
                <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
                <div>
                    <p className="text-sm font-semibold text-emerald-400">Analysis Complete</p>
                    <p className="text-xs text-slate-500">
                        AI review finished · {code_review?.length || 0} issues found · Language: <span className="text-slate-400 capitalize">{language || 'Unknown'}</span>
                    </p>
                </div>
            </motion.div>

            {/* Top row: Score + Severity */}
            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
                <ScoreCard score={overall_score ?? 0} />
                <SeveritySummary summary={severity_summary ?? { low: 0, medium: 0, high: 0 }} />
            </div>

            {/* Metrics */}
            <MetricsSection metrics={metrics} />

            {/* Issues */}
            <IssuesPanel issues={code_review ?? []} />

            {/* Optimized Code */}
            <OptimizedCodePanel code={optimized_code} language={language} />
        </motion.div>
    );
}
