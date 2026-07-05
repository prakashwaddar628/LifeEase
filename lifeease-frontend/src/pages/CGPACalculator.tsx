import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

interface Subject {
    credits: number;
    grade: string;
}

interface CGPAData {
    subjects: Subject[];
}

const GRADE_POINTS: Record<string, number> = {
    'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'F': 0
};

export function CGPACalculator() {
    const { register, control, handleSubmit } = useForm<CGPAData>({
        defaultValues: {
            subjects: [{ credits: 3, grade: 'A' }, { credits: 3, grade: 'B+' }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "subjects"
    });

    const [cgpa, setCgpa] = useState<number | null>(null);

    const onSubmit = (data: CGPAData) => {
        let totalCredits = 0;
        let totalGradePoints = 0;

        data.subjects.forEach(sub => {
            const credits = Number(sub.credits);
            const points = GRADE_POINTS[sub.grade] || 0;
            totalCredits += credits;
            totalGradePoints += (credits * points);
        });

        if (totalCredits === 0) setCgpa(0);
        else setCgpa(totalGradePoints / totalCredits);
    };

    return (
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                        <GraduationCap size={28} />
                    </div>
                    CGPA Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Calculate your semester or cumulative GPA.</p>
            </div>

            <Card>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex gap-4 font-semibold text-gray-600 dark:text-gray-300 text-sm px-2">
                            <div className="flex-1">Credits</div>
                            <div className="flex-1">Grade (O, A+, A, B+, B, C, F)</div>
                            <div className="w-10"></div>
                        </div>
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex gap-4 items-start">
                                <div className="flex-1">
                                    <Input 
                                        type="number" 
                                        step="0.5"
                                        placeholder="e.g. 3"
                                        {...register(`subjects.${index}.credits`, { required: true, min: 0.5 })} 
                                    />
                                </div>
                                <div className="flex-1">
                                    <select 
                                        className="w-full px-4 py-2.5 rounded-xl border bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#aa3bff]/50 focus:border-[#aa3bff] transition-colors dark:text-white"
                                        {...register(`subjects.${index}.grade`)}
                                    >
                                        <option value="O">O (10)</option>
                                        <option value="A+">A+ (9)</option>
                                        <option value="A">A (8)</option>
                                        <option value="B+">B+ (7)</option>
                                        <option value="B">B (6)</option>
                                        <option value="C">C (5)</option>
                                        <option value="F">F (0)</option>
                                    </select>
                                </div>
                                <div className="w-10 pt-1">
                                    {fields.length > 1 && (
                                        <button type="button" onClick={() => remove(index)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                            <Trash2 size={20} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button 
                        type="button" 
                        variant="outline" 
                        className="w-full border-dashed"
                        onClick={() => append({ credits: 3, grade: 'A' })}
                    >
                        <Plus size={18} className="mr-2 inline" /> Add Subject
                    </Button>

                    <Button type="submit" className="w-full h-12 text-lg bg-amber-500 hover:bg-amber-600 shadow-amber-500/20">
                        Calculate CGPA
                    </Button>
                </form>
            </Card>

            {cgpa !== null && (
                <div className="mt-8 text-center animate-in zoom-in-95 duration-300">
                    <Card className="flex flex-col items-center justify-center p-8 border-amber-100 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-900/10">
                        <div className="text-gray-500 font-medium mb-2">Your CGPA is</div>
                        <div className="text-6xl font-black text-amber-500">
                            {cgpa.toFixed(2)}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
