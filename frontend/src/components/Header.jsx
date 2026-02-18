import { motion } from 'framer-motion';
import { Code2, Zap, Github } from 'lucide-react';

export default function Header() {
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 border-b border-white/5"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-purple-500/5" />
            <div className="relative max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-40 rounded-xl" />
                        <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                            <Code2 size={20} className="text-white" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gradient-purple tracking-tight">
                            CodeRefine AI
                        </h1>
                        <p className="text-xs text-slate-500 font-medium tracking-wide">Intelligent Code Analysis</p>
                    </div>
                </div>

                {/* Center badge */}
                <div className="hidden md:flex items-center gap-2 glass-card px-4 py-2 rounded-full">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-xs text-slate-400 font-medium">AI Engine Active</span>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <Zap size={14} className="text-yellow-400" />
                        <span className="hidden sm:inline">Powered by Gemini</span>
                    </div>
                    <a
                        href="#"
                        className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg text-slate-400 hover:text-white transition-colors text-sm"
                    >
                        <Github size={16} />
                        <span className="hidden sm:inline">GitHub</span>
                    </a>
                </div>
            </div>
        </motion.header>
    );
}
