import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Activity } from 'lucide-react';

interface BMIData {
    height: number;
    weight: number;
}

export function BMICalculator() {
    const { register, handleSubmit, formState: { errors } } = useForm<BMIData>();
    const [result, setResult] = useState<{ bmi: number, category: string, color: string } | null>(null);

    const onSubmit = (data: BMIData) => {
        const heightInMeters = data.height / 100;
        const bmi = data.weight / (heightInMeters * heightInMeters);
        
        let category = '';
        let color = '';
        
        if (bmi < 18.5) { category = 'Underweight'; color = 'text-blue-500'; }
        else if (bmi >= 18.5 && bmi < 24.9) { category = 'Normal weight'; color = 'text-emerald-500'; }
        else if (bmi >= 25 && bmi < 29.9) { category = 'Overweight'; color = 'text-amber-500'; }
        else { category = 'Obesity'; color = 'text-red-500'; }

        setResult({ bmi, category, color });
    };

    return (
        <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
                        <Activity size={28} />
                    </div>
                    BMI Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Check your Body Mass Index quickly.</p>
            </div>

            <Card>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                    <Input 
                        label="Height (in cm)" 
                        type="number" 
                        step="1"
                        placeholder="e.g. 175"
                        {...register('height', { required: 'Required', min: 1 })}
                        error={errors.height?.message}
                    />
                    <Input 
                        label="Weight (in kg)" 
                        type="number" 
                        step="0.1"
                        placeholder="e.g. 70"
                        {...register('weight', { required: 'Required', min: 1 })}
                        error={errors.weight?.message}
                    />
                    
                    <Button type="submit" className="mt-2 text-lg h-12 bg-rose-500 hover:bg-rose-600 shadow-rose-500/20">
                        Calculate BMI
                    </Button>
                </form>
            </Card>

            {result && (
                <div className="mt-8 text-center animate-in zoom-in-95 duration-300">
                    <Card className="flex flex-col items-center justify-center p-8 border-rose-100 dark:border-rose-900/30">
                        <div className="text-gray-500 font-medium mb-2">Your BMI is</div>
                        <div className={`text-6xl font-black mb-4 ${result.color}`}>
                            {result.bmi.toFixed(1)}
                        </div>
                        <div className={`text-xl font-bold px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 ${result.color}`}>
                            {result.category}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
