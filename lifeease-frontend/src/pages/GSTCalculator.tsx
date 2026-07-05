import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { IndianRupee } from 'lucide-react';

export function GSTCalculator() {
    const [amount, setAmount] = useState<number | ''>('');
    const [rate, setRate] = useState<number>(18);
    const [mode, setMode] = useState<'add' | 'remove'>('add');
    const [result, setResult] = useState<{ netAmount: number, gstAmount: number, totalAmount: number } | null>(null);

    const calculate = () => {
        if (!amount) return;
        const amt = Number(amount);
        const r = Number(rate);

        let netAmount = 0;
        let gstAmount = 0;
        let totalAmount = 0;

        if (mode === 'add') {
            netAmount = amt;
            gstAmount = amt * (r / 100);
            totalAmount = netAmount + gstAmount;
        } else {
            totalAmount = amt;
            gstAmount = amt - (amt * (100 / (100 + r)));
            netAmount = totalAmount - gstAmount;
        }

        setResult({ netAmount, gstAmount, totalAmount });
    };

    return (
        <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                        <IndianRupee size={28} />
                    </div>
                    GST Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Add or remove GST from a given amount.</p>
            </div>

            <Card className="mb-6">
                <div className="flex gap-4 mb-6 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
                    <button 
                        onClick={() => setMode('add')}
                        className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${mode === 'add' ? 'bg-white dark:bg-gray-700 shadow text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400'}`}
                    >
                        Add GST (+ GST)
                    </button>
                    <button 
                        onClick={() => setMode('remove')}
                        className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${mode === 'remove' ? 'bg-white dark:bg-gray-700 shadow text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400'}`}
                    >
                        Remove GST (- GST)
                    </button>
                </div>

                <div className="space-y-6">
                    <Input 
                        label={mode === 'add' ? 'Net Amount (Before GST)' : 'Total Amount (After GST)'} 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        placeholder="e.g. 1000"
                    />
                    
                    <div>
                        <label className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            <span>GST Rate (%)</span>
                            <span className="text-emerald-600 font-bold">{rate}%</span>
                        </label>
                        <div className="flex gap-2 mb-4">
                            {[5, 12, 18, 28].map((preset) => (
                                <button 
                                    key={preset}
                                    onClick={() => setRate(preset)}
                                    className={`flex-1 py-2 rounded-lg border transition-colors ${rate === preset ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                                >
                                    {preset}%
                                </button>
                            ))}
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="30" 
                            value={rate}
                            onChange={(e) => setRate(Number(e.target.value))}
                            className="w-full accent-emerald-500"
                        />
                    </div>
                    
                    <Button onClick={calculate} className="w-full h-12 text-lg bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20">
                        Calculate Result
                    </Button>
                </div>
            </Card>

            {result && (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4">
                    <Card className="flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                        <span className="font-medium text-gray-600 dark:text-gray-400">Net Amount</span>
                        <span className="font-bold text-xl text-gray-900 dark:text-white">₹{result.netAmount.toFixed(2)}</span>
                    </Card>
                    <Card className="flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                        <span className="font-medium text-gray-600 dark:text-gray-400">GST Amount ({rate}%)</span>
                        <span className="font-bold text-xl text-red-500">+ ₹{result.gstAmount.toFixed(2)}</span>
                    </Card>
                    <Card className="flex justify-between items-center bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/50">
                        <span className="font-bold text-emerald-700 dark:text-emerald-500">Total Amount</span>
                        <span className="font-black text-2xl text-emerald-600 dark:text-emerald-400">₹{result.totalAmount.toFixed(2)}</span>
                    </Card>
                </div>
            )}
        </div>
    );
}
