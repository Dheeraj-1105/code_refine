import { motion } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Sparkles, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function OptimizedCodePanel({ code, language }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        if (!code) return;
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass-card gradient-border rounded-2xl overflow-hidden"
        >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-purple-400" />
                    <h3 className="text-sm font-semibold text-slate-300">Optimized Code</h3>
                    {language && (
                        <span className="text-xs text-slate-500 glass-card px-2 py-0.5 rounded-full capitalize">
                            {language}
                        </span>
                    )}
                </div>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white glass-card px-3 py-1.5 rounded-lg transition-colors"
                >
                    {copied ? (
                        <>
                            <Check size={13} className="text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy size={13} />
                            Copy
                        </>
                    )}
                </button>
            </div>

            {/* Monaco Editor */}
            <div className="h-[400px]">
                <Editor
                    height="100%"
                    language={language?.toLowerCase() || 'javascript'}
                    value={code || '// No optimized code returned'}
                    theme="vs-dark"
                    options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        fontSize: 13,
                        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        fontLigatures: true,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        wordWrap: 'on',
                        padding: { top: 16, bottom: 16 },
                        renderLineHighlight: 'none',
                        scrollbar: {
                            verticalScrollbarSize: 6,
                            horizontalScrollbarSize: 6,
                        },
                    }}
                />
            </div>
        </motion.div>
    );
}
