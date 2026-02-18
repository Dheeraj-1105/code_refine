import { motion } from 'framer-motion';
import { FileText, FileX, MessageSquare, FunctionSquare, Cpu, Activity } from 'lucide-react';

const metricItems = [
    { key: 'total_lines', label: 'Total Lines', icon: FileText, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    { key: 'blank_lines', label: 'Blank Lines', icon: FileX, color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
    { key: 'comment_lines', label: 'Comment Lines', icon: MessageSquare, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
    { key: 'function_count', label: 'Functions', icon: FunctionSquare, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
    { key: 'complexity_score', label: 'Complexity', icon: Cpu, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
];

function MetricCard({ item, value, index }) {
    const Icon = item.icon;
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * index }}
            className={`metric-card rounded-xl p-4 border ${item.border} flex flex-col gap-2`}
        >
            <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center`}>
                <Icon size={15} className={item.color} />
            </div>
            <div>
                <div className={`text-2xl font-bold ${item.color}`}>{value ?? '—'}</div>
                <div className="text-xs text-slate-500 mt-0.5">{item.label}</div>
            </div>
        </motion.div>
    );
}

export default function MetricsSection({ metrics }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card gradient-border rounded-2xl p-6"
        >
            <div className="flex items-center gap-2 mb-5">
                <Activity size={16} className="text-indigo-400" />
                <h3 className="text-sm font-semibold text-slate-300">Code Metrics</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {metricItems.map((item, i) => (
                    <MetricCard key={item.key} item={item} value={metrics?.[item.key]} index={i} />
                ))}
            </div>
        </motion.div>
    );
}
