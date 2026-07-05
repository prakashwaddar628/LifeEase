import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraduationCap } from 'lucide-react';

export function PercentageCalculator() {
    const [part, setPart] = useState<string>('');
    const [total, setTotal] = useState<string>('');
    const [result1, setResult1] = useState<number | null>(null);

    const [percent, setPercent] = useState<string>('');
    const [number, setNumber] = useState<string>('');
    const [result2, setResult2] = useState<number | null>(null);

    const calc1 = () => {
        if (!part || !total) return;
        setResult1((Number(part) / Number(total)) * 100);
    };

    const calc2 = () => {
        if (!percent || !number) return;
        setResult2((Number(percent) / 100) * Number(number));
    };

    return (
        <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                        <GraduationCap size={28} />
                    </div>
                    Percentage Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Calculate percentages in multiple ways.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <h2 className="text-lg font-bold mb-4">What is X out of Y?</h2>
                    <div className="space-y-4">
                        <Input 
                            placeholder="X (Part)" 
                            type="number" 
                            value={part}
                            onChange={e => setPart(e.target.value)}
                        />
                        <div className="text-center text-gray-500 font-medium">out of</div>
                        <Input 
                            placeholder="Y (Total)" 
                            type="number" 
                            value={total}
                            onChange={e => setTotal(e.target.value)}
                        />
                        <Button onClick={calc1} className="w-full bg-amber-500 hover:bg-amber-600">Calculate</Button>
                        
                        {result1 !== null && (
                            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-xl text-center">
                                <span className="text-gray-600 dark:text-gray-400">Result: </span>
                                <span className="font-bold text-2xl text-amber-600 dark:text-amber-400">{result1.toFixed(2)}%</span>
                            </div>
                        )}
                    </div>
                </Card>

                <Card>
                    <h2 className="text-lg font-bold mb-4">What is X% of Y?</h2>
                    <div className="space-y-4">
                        <Input 
                            placeholder="X (Percentage)" 
                            type="number" 
                            value={percent}
                            onChange={e => setPercent(e.target.value)}
                        />
                        <div className="text-center text-gray-500 font-medium">% of</div>
                        <Input 
                            placeholder="Y (Number)" 
                            type="number" 
                            value={number}
                            onChange={e => setNumber(e.target.value)}
                        />
                        <Button onClick={calc2} className="w-full bg-amber-500 hover:bg-amber-600">Calculate</Button>
                        
                        {result2 !== null && (
                            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-xl text-center">
                                <span className="text-gray-600 dark:text-gray-400">Result: </span>
                                <span className="font-bold text-2xl text-amber-600 dark:text-amber-400">{result2.toFixed(2)}</span>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
