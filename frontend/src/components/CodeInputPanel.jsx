import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Play, Loader2, Code, Globe, ChevronDown } from 'lucide-react';

const PLACEHOLDER_CODE = `# Python example - paste your code here
def calculate_fibonacci(n):
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[i-1] + fib[i-2])
    return fib

def find_duplicates(lst):
    seen = []
    duplicates = []
    for item in lst:
        if item in seen:
            duplicates.append(item)
        else:
            seen.append(item)
    return duplicates

# Main execution
if __name__ == "__main__":
    result = calculate_fibonacci(10)
    print("Fibonacci:", result)
    
    data = [1, 2, 3, 2, 4, 3, 5]
    dups = find_duplicates(data)
    print("Duplicates:", dups)
`;

const LANGUAGES = [
    { value: 'python', label: 'Python' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'c', label: 'C' },
    { value: 'go', label: 'Go' },
    { value: 'rust', label: 'Rust' },
    { value: 'php', label: 'PHP' },
    { value: 'ruby', label: 'Ruby' },
];

export default function CodeInputPanel({ onAnalyze, loading }) {
    const [code, setCode] = useState(PLACEHOLDER_CODE);
    const [language, setLanguage] = useState('python');
    const editorRef = useRef(null);

    const handleEditorMount = (editor) => {
        editorRef.current = editor;
    };

    const handleAnalyze = () => {
        const currentCode = editorRef.current?.getValue() || code;
        onAnalyze(currentCode, language);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card gradient-border rounded-2xl overflow-hidden"
        >
            {/* Toolbar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                    {/* Traffic lights */}
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/70" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                        <div className="w-3 h-3 rounded-full bg-green-500/70" />
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                        <Code size={14} />
                        <span className="text-sm font-medium">Code Editor</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Language selector */}
                    <div className="relative">
                        <Globe size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="appearance-none glass-card pl-8 pr-8 py-1.5 rounded-lg text-sm text-slate-300 border border-white/10 bg-transparent focus:outline-none focus:border-indigo-500/50 cursor-pointer"
                        >
                            {LANGUAGES.map((lang) => (
                                <option key={lang.value} value={lang.value} className="bg-[#1c2333]">
                                    {lang.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    </div>

                    {/* Analyze button */}
                    <button
                        onClick={handleAnalyze}
                        disabled={loading}
                        className="btn-primary flex items-center gap-2 text-sm"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={15} className="animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                <Play size={15} className="fill-white" />
                                Analyze Code
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Monaco Editor */}
            <div className="h-[420px]">
                <Editor
                    height="100%"
                    language={language}
                    defaultValue={PLACEHOLDER_CODE}
                    theme="vs-dark"
                    onMount={handleEditorMount}
                    onChange={(value) => setCode(value || '')}
                    options={{
                        minimap: { enabled: true, scale: 0.8 },
                        fontSize: 13,
                        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        fontLigatures: true,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        wordWrap: 'on',
                        padding: { top: 16, bottom: 16 },
                        renderLineHighlight: 'line',
                        cursorBlinking: 'smooth',
                        smoothScrolling: true,
                        scrollbar: {
                            verticalScrollbarSize: 6,
                            horizontalScrollbarSize: 6,
                        },
                        suggest: {
                            showKeywords: true,
                        },
                    }}
                />
            </div>

            {/* Footer hint */}
            <div className="px-6 py-3 border-t border-white/5 flex items-center justify-between">
                <p className="text-xs text-slate-600">
                    Paste your code above and click <span className="text-indigo-400">Analyze Code</span> to get AI-powered insights
                </p>
                <div className="flex items-center gap-1 text-xs text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    Ready
                </div>
            </div>
        </motion.div>
    );
}
