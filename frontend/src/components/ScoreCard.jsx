import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { Award } from 'lucide-react';

function getScoreColor(score) {
    if (score >= 80) return { stroke: '#10b981', glow: 'rgba(16,185,129,0.4)', text: 'text-emerald-400', label: 'Excellent', bg: 'from-emerald-500/10 to-emerald-500/5' };
    if (score >= 50) return { stroke: '#f59e0b', glow: 'rgba(245,158,11,0.4)', text: 'text-yellow-400', label: 'Moderate', bg: 'from-yellow-500/10 to-yellow-500/5' };
    return { stroke: '#ef4444', glow: 'rgba(239,68,68,0.4)', text: 'text-red-400', label: 'Needs Work', bg: 'from-red-500/10 to-red-500/5' };
}

export default function ScoreCard({ score }) {
    const colors = getScoreColor(score);
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const progress = (score / 100) * circumference;

    const count = useMotionValue(0);
    const rounded = useTransform(count, (v) => Math.round(v));

    useEffect(() => {
        const controls = animate(count, score, { duration: 1.5, ease: 'easeOut' });
        return controls.stop;
    }, [score]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`glass-card gradient-border rounded-2xl p-6 flex flex-col items-center gap-4 bg-gradient-to-b ${colors.bg}`}
        >
            <div className="flex items-center gap-2 self-start">
                <Award size={16} className={colors.text} />
                <span className="text-sm font-semibold text-slate-300">Overall Score</span>
            </div>

            <div className="relative">
                {/* Glow effect */}
                <div
                    className="absolute inset-0 rounded-full blur-xl opacity-30"
                    style={{ background: colors.glow }}
                />
                <svg width="140" height="140" className="relative -rotate-90">
                    {/* Background track */}
                    <circle
                        cx="70" cy="70" r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="10"
                    />
                    {/* Progress arc */}
                    <motion.circle
                        cx="70" cy="70" r={radius}
                        fill="none"
                        stroke={colors.stroke}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: circumference - progress }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        style={{ filter: `drop-shadow(0 0 8px ${colors.stroke})` }}
                    />
                </svg>

                {/* Score text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span className={`text-4xl font-bold ${colors.text}`}>
                        {rounded}
                    </motion.span>
                    <span className="text-xs text-slate-500 font-medium">/ 100</span>
                </div>
            </div>

            <div className={`text-sm font-semibold ${colors.text} glass-card px-4 py-1.5 rounded-full`}>
                {colors.label}
            </div>
        </motion.div>
    );
}
