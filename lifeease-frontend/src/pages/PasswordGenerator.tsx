import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Lock, Copy, Check } from 'lucide-react';

export function PasswordGenerator() {
    const [length, setLength] = useState(16);
    const [useUpper, setUseUpper] = useState(true);
    const [useLower, setUseLower] = useState(true);
    const [useNumbers, setUseNumbers] = useState(true);
    const [useSymbols, setUseSymbols] = useState(true);
    
    const [password, setPassword] = useState('');
    const [copied, setCopied] = useState(false);

    const generatePassword = () => {
        const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lower = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

        let chars = '';
        if (useUpper) chars += upper;
        if (useLower) chars += lower;
        if (useNumbers) chars += numbers;
        if (useSymbols) chars += symbols;

        if (chars === '') return;

        let generated = '';
        for (let i = 0; i < length; i++) {
            generated += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setPassword(generated);
        setCopied(false);
    };

    const copyToClipboard = () => {
        if (!password) return;
        navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gray-500/10 text-gray-500">
                        <Lock size={28} />
                    </div>
                    Password Generator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Create strong, secure passwords instantly.</p>
            </div>

            <Card className="mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#aa3bff]/5 to-transparent pointer-events-none"></div>
                <div className="flex justify-between items-center relative z-10">
                    <div className="text-2xl font-mono text-gray-900 dark:text-white break-all pr-4">
                        {password || 'Click Generate'}
                    </div>
                    <button 
                        onClick={copyToClipboard}
                        disabled={!password}
                        className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors disabled:opacity-50"
                    >
                        {copied ? <Check size={20} className="text-emerald-500" /> : <Copy size={20} />}
                    </button>
                </div>
            </Card>

            <Card>
                <div className="space-y-6">
                    <div>
                        <label className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            <span>Password Length</span>
                            <span className="text-[#aa3bff] font-bold">{length}</span>
                        </label>
                        <input 
                            type="range" 
                            min="6" 
                            max="64" 
                            value={length}
                            onChange={(e) => setLength(Number(e.target.value))}
                            className="w-full accent-[#aa3bff]"
                        />
                    </div>
                    
                    <div className="space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} className="w-5 h-5 accent-[#aa3bff] rounded" />
                            <span className="text-gray-700 dark:text-gray-300">Uppercase Letters (A-Z)</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" checked={useLower} onChange={(e) => setUseLower(e.target.checked)} className="w-5 h-5 accent-[#aa3bff] rounded" />
                            <span className="text-gray-700 dark:text-gray-300">Lowercase Letters (a-z)</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} className="w-5 h-5 accent-[#aa3bff] rounded" />
                            <span className="text-gray-700 dark:text-gray-300">Numbers (0-9)</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} className="w-5 h-5 accent-[#aa3bff] rounded" />
                            <span className="text-gray-700 dark:text-gray-300">Symbols (!@#$...)</span>
                        </label>
                    </div>

                    <Button onClick={generatePassword} className="w-full h-12 text-lg">
                        Generate Password
                    </Button>
                </div>
            </Card>
        </div>
    );
}
