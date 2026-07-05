import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Settings } from 'lucide-react';

export function AgeCalculator() {
    const [dob, setDob] = useState<string>('');
    const [result, setResult] = useState<{ years: number, months: number, days: number } | null>(null);

    useEffect(() => {
        if (!dob) {
            setResult(null);
            return;
        }

        const birthDate = new Date(dob);
        const today = new Date();

        if (birthDate > today) {
            setResult(null);
            return;
        }

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        if (days < 0) {
            months--;
            const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += previousMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        setResult({ years, months, days });
    }, [dob]);

    return (
        <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gray-500/10 text-gray-500">
                        <Settings size={28} />
                    </div>
                    Age Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Find out your exact age in years, months, and days.</p>
            </div>

            <Card className="mb-8">
                <Input 
                    label="Date of Birth" 
                    type="date" 
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                />
            </Card>

            {result && (
                <div className="grid grid-cols-3 gap-4 animate-in zoom-in-95 duration-300 text-center">
                    <Card className="p-6 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 border-indigo-100 dark:border-indigo-800/50">
                        <div className="text-4xl font-black text-indigo-600 dark:text-indigo-400 mb-1">{result.years}</div>
                        <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Years</div>
                    </Card>
                    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-emerald-100 dark:border-emerald-800/50">
                        <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400 mb-1">{result.months}</div>
                        <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Months</div>
                    </Card>
                    <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-100 dark:border-amber-800/50">
                        <div className="text-4xl font-black text-amber-600 dark:text-amber-400 mb-1">{result.days}</div>
                        <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Days</div>
                    </Card>
                </div>
            )}
        </div>
    );
}
