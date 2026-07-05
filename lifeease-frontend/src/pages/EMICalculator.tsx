import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Calculator, IndianRupee } from 'lucide-react';

interface EMIData {
    principal: number;
    interestRate: number;
    tenureYears: number;
}

export function EMICalculator() {
    const { register, handleSubmit, formState: { errors } } = useForm<EMIData>();
    const [result, setResult] = useState<{ emi: number, totalInterest: number, totalPayment: number } | null>(null);

    const onSubmit = (data: EMIData) => {
        const p = data.principal;
        const r = data.interestRate / 12 / 100; // monthly interest rate
        const n = data.tenureYears * 12; // tenure in months

        if (r === 0) {
            const emi = p / n;
            setResult({ emi, totalInterest: 0, totalPayment: p });
            return;
        }

        const emi = p * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
        const totalPayment = emi * n;
        const totalInterest = totalPayment - p;

        setResult({
            emi,
            totalInterest,
            totalPayment
        });
    };

    return (
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                        <Calculator size={28} />
                    </div>
                    EMI Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Calculate your Equated Monthly Installment for loans.</p>
            </div>

            <Card>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                    <Input 
                        label="Loan Amount (Principal)" 
                        type="number" 
                        step="1"
                        {...register('principal', { required: 'Required', min: 1 })}
                        error={errors.principal?.message}
                    />
                    <div className="grid sm:grid-cols-2 gap-6">
                        <Input 
                            label="Annual Interest Rate (%)" 
                            type="number" 
                            step="0.1"
                            {...register('interestRate', { required: 'Required', min: 0 })}
                            error={errors.interestRate?.message}
                        />
                        <Input 
                            label="Tenure (in Years)" 
                            type="number" 
                            step="0.5"
                            {...register('tenureYears', { required: 'Required', min: 0.5 })}
                            error={errors.tenureYears?.message}
                        />
                    </div>
                    
                    <Button type="submit" className="mt-2 text-lg h-12 bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20">
                        Calculate EMI
                    </Button>
                </form>
            </Card>

            {result && (
                <div className="mt-8 grid sm:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4">
                    <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/50">
                        <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1 text-sm">Monthly EMI</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                            ₹{result.emi.toFixed(0)}
                        </div>
                    </Card>
                    <Card className="bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700">
                        <div className="text-gray-600 dark:text-gray-400 font-semibold mb-1 text-sm">Total Interest</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                            ₹{result.totalInterest.toFixed(0)}
                        </div>
                    </Card>
                    <Card className="bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700">
                        <div className="text-gray-600 dark:text-gray-400 font-semibold mb-1 text-sm">Total Payment</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                            ₹{result.totalPayment.toFixed(0)}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
