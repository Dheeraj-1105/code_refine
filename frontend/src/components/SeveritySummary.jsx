import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, XOctagon, BarChart3 } from 'lucide-react';

const severityConfig = {
    low: {
        label: 'Low',
        icon: ShieldCheck,
        color: 'text-blue-400',
        bg: 'from-blue-500/10 to-blue-500/5',
        border: 'border-blue-500/20',
        badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        glow: 'rgba(59,130,246,0.2)',
    },
    medium: {
        label: 'Medium',
        icon: AlertTriangle,
        color: 'text-orange-400',
        bg: 'from-orange-500/10 to-orange-500/5',
        border: 'border-orange-500/20',
        badge: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
        glow: 'rgba(249,115,22,0.2)',
    },
    high: {
        label: 'High',
        icon: XOctagon,
        color: 'text-red-400',
        bg: 'from-red-500/10 to-red-500/5',
        border: 'border-red-500/20',
        badge: 'bg-red-500/20 text-red-400 border-red-500/30',
        glow: 'rgba(239,68,68,0.2)',
    },
};

function SeverityCard({ type, count, index }) {
    const config = severityConfig[type];
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
            className={`glass-card rounded-2xl p-5 bg-gradient-to-b ${config.bg} border ${config.border} flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-300`}
            style={{ boxShadow: `0 8px 32px ${config.glow}` }}
        >
            <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${config.badge} border`}>
                    <Icon size={16} />
                </div>
                <span className={`text-xs font-semibold uppercase tracking-wider ${config.color} opacity-70`}>
                    {config.label}
                </span>
            </div>

            <div>
                <motion.div
                    className={`text-4xl font-bold ${config.color}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                >
                    {count}
                </motion.div>
                <p className="text-xs text-slate-500 mt-1">
                    {count === 1 ? 'issue found' : 'issues found'}
                </p>
            </div>
        </motion.div>
    );
}

export default function SeveritySummary({ summary }) {
    const total = (summary.low || 0) + (summary.medium || 0) + (summary.high || 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card gradient-border rounded-2xl p-6"
        >
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                    <BarChart3 size={16} className="text-indigo-400" />
                    <h3 className="text-sm font-semibold text-slate-300">Severity Summary</h3>
                </div>
                <span className="text-xs text-slate-500 glass-card px-3 py-1 rounded-full">
                    {total} total issue{total !== 1 ? 's' : ''}
                </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {['low', 'medium', 'high'].map((type, i) => (
                    <SeverityCard key={type} type={type} count={summary[type] || 0} index={i} />
                ))}
            </div>
        </motion.div>
    );
}
