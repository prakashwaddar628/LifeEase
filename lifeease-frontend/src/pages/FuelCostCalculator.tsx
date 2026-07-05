import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { MapPin, Fuel, IndianRupee, Loader2 } from 'lucide-react';

interface FuelFormData {
    distance: number;
    mileage: number;
    fuelPrice: number;
}

interface FuelResult {
    fuelRequired: number;
    estimatedCost: number;
}

export function FuelCostCalculator() {
    const { register, handleSubmit, formState: { errors } } = useForm<FuelFormData>();
    const [result, setResult] = useState<FuelResult | null>(null);
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data: FuelFormData) => {
        try {
            setLoading(true);
            const response = await api.post('/travel/fuel-cost', data);
            setResult(response.data);
        } catch (error) {
            console.error('Failed to calculate fuel cost', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                        <MapPin size={28} />
                    </div>
                    Fuel Cost Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Accurately estimate your travel expenses before hitting the road.</p>
            </div>

            <Card>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                        <Input 
                            label="Distance (in km)" 
                            type="number" 
                            step="0.1"
                            placeholder="e.g. 150"
                            {...register('distance', { required: 'Distance is required', min: 0.1 })}
                            error={errors.distance?.message}
                        />
                        <Input 
                            label="Mileage (km/L)" 
                            type="number" 
                            step="0.1"
                            placeholder="e.g. 15"
                            {...register('mileage', { required: 'Mileage is required', min: 0.1 })}
                            error={errors.mileage?.message}
                        />
                    </div>
                    
                    <Input 
                        label="Fuel Price (per L)" 
                        type="number" 
                        step="0.01"
                        placeholder="e.g. 100"
                        {...register('fuelPrice', { required: 'Fuel price is required', min: 0.1 })}
                        error={errors.fuelPrice?.message}
                    />

                    <Button type="submit" disabled={loading} className="mt-2 text-lg h-12 flex justify-center items-center gap-2">
                        {loading ? <Loader2 className="animate-spin" /> : <Fuel size={20} />}
                        Calculate Trip Cost
                    </Button>
                </form>
            </Card>

            {result && (
                <div className="mt-8 grid sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4">
                    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-100 dark:border-blue-800/50">
                        <div className="text-blue-600 dark:text-blue-400 font-semibold mb-1">Fuel Required</div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white">
                            {result.fuelRequired.toFixed(2)} <span className="text-lg font-medium text-gray-500">Liters</span>
                        </div>
                    </Card>
                    <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-emerald-100 dark:border-emerald-800/50">
                        <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1">Estimated Cost</div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                            <IndianRupee size={28} className="mr-1 opacity-70" /> {result.estimatedCost.toFixed(2)}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
