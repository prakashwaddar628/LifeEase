import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { IndianRupee, ArrowRightLeft } from 'lucide-react';
import axios from 'axios';

export function CurrencyConverter() {
    const [amount, setAmount] = useState<string>('1');
    const [from, setFrom] = useState('USD');
    const [to, setTo] = useState('INR');
    const [rates, setRates] = useState<Record<string, number>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://open.er-api.com/v6/latest/USD')
            .then(res => {
                setRates(res.data.rates);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const swap = () => {
        setFrom(to);
        setTo(from);
    };

    let result = 0;
    if (rates[from] && rates[to] && amount) {
        const amountInUSD = Number(amount) / rates[from];
        result = amountInUSD * rates[to];
    }

    const currencies = Object.keys(rates).sort();

    return (
        <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
                        <IndianRupee size={28} />
                    </div>
                    Currency Converter
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Live exchange rates for global currencies.</p>
            </div>

            <Card>
                {loading ? (
                    <div className="text-center py-10 text-gray-500 animate-pulse">Loading live rates...</div>
                ) : (
                    <div className="space-y-6">
                        <Input 
                            label="Amount" 
                            type="number" 
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                        />
                        
                        <div className="flex items-center gap-4">
                            <div className="flex-1">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">From</label>
                                <select 
                                    className="w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:border-indigo-500 transition-colors dark:text-white"
                                    value={from}
                                    onChange={e => setFrom(e.target.value)}
                                >
                                    {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            
                            <button onClick={swap} className="mt-6 p-3 rounded-full bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 transition-colors">
                                <ArrowRightLeft size={20} />
                            </button>
                            
                            <div className="flex-1">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">To</label>
                                <select 
                                    className="w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:border-indigo-500 transition-colors dark:text-white"
                                    value={to}
                                    onChange={e => setTo(e.target.value)}
                                >
                                    {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="mt-6 p-6 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-xl text-center">
                            <div className="text-gray-500 font-medium mb-2">{amount} {from} =</div>
                            <div className="text-4xl font-black text-indigo-600 dark:text-indigo-400">
                                {result.toLocaleString(undefined, { maximumFractionDigits: 2 })} <span className="text-xl">{to}</span>
                            </div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
}
