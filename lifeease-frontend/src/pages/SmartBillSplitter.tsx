import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import api from '../services/api';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Receipt, Plus, Trash2, Users, IndianRupee, Loader2 } from 'lucide-react';

interface BillItem {
    name: string;
    price: number;
    quantity: number;
}

interface PersonOrder {
    name: string;
    items: BillItem[];
}

interface SplitFormData {
    gstPercentage: number;
    serviceChargePercentage: number;
    deliveryCharge: number;
    discountPercentage: number;
    persons: PersonOrder[];
}

interface PersonShare {
    name: string;
    itemsTotal: number;
    shareOfGst: number;
    shareOfServiceCharge: number;
    shareOfDelivery: number;
    shareOfDiscount: number;
    finalAmount: number;
}

interface BillSplitResponse {
    subtotal: number;
    totalGst: number;
    totalServiceCharge: number;
    deliveryCharge: number;
    totalDiscount: number;
    grandTotal: number;
    shares: PersonShare[];
}

export function SmartBillSplitter() {
    const { register, control, handleSubmit, watch } = useForm<SplitFormData>({
        defaultValues: {
            gstPercentage: 0,
            serviceChargePercentage: 0,
            deliveryCharge: 0,
            discountPercentage: 0,
            persons: [{ name: '', items: [{ name: '', price: 0, quantity: 1 }] }]
        }
    });

    const { fields: personFields, append: appendPerson, remove: removePerson } = useFieldArray({
        control,
        name: "persons"
    });

    const [result, setResult] = useState<BillSplitResponse | null>(null);
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data: SplitFormData) => {
        try {
            setLoading(true);
            const response = await api.post('/finance/split-bill', data);
            setResult(response.data);
        } catch (error) {
            console.error('Failed to split bill', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                            <Receipt size={28} />
                        </div>
                        Smart Bill Splitter
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">Accurately divide the bill including GST, service charges, and discounts.</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <form id="split-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        
                        <Card className="bg-gray-50/50 dark:bg-gray-900/20">
                            <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Users size={20}/> People & Orders</h2>
                            
                            <div className="space-y-6">
                                {personFields.map((person, personIndex) => (
                                    <div key={person.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 relative">
                                        {personFields.length > 1 && (
                                            <button type="button" onClick={() => removePerson(personIndex)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                        <div className="mb-4 pr-8">
                                            <Input 
                                                placeholder="Person Name (e.g. Alice)" 
                                                {...register(`persons.${personIndex}.name`, { required: true })}
                                            />
                                        </div>
                                        
                                        <PersonItems 
                                            control={control} 
                                            register={register} 
                                            personIndex={personIndex} 
                                        />
                                    </div>
                                ))}
                            </div>
                            
                            <Button 
                                type="button" 
                                variant="outline" 
                                className="w-full mt-4 border-dashed"
                                onClick={() => appendPerson({ name: '', items: [{ name: '', price: 0, quantity: 1 }] })}
                            >
                                <Plus size={18} className="mr-2 inline" /> Add Person
                            </Button>
                        </Card>

                        <Card>
                            <h2 className="text-lg font-bold mb-4">Additional Charges & Discounts</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Input label="GST (%)" type="number" step="0.1" {...register('gstPercentage')} />
                                <Input label="Service Charge (%)" type="number" step="0.1" {...register('serviceChargePercentage')} />
                                <Input label="Delivery Charge (Fixed)" type="number" step="0.1" {...register('deliveryCharge')} />
                                <Input label="Discount (%)" type="number" step="0.1" {...register('discountPercentage')} />
                            </div>
                        </Card>

                    </form>
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-4">
                        <Button type="submit" form="split-form" disabled={loading} fullWidth className="h-14 text-lg bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20">
                            {loading ? <Loader2 className="animate-spin mr-2 inline" size={24}/> : <Receipt className="mr-2 inline" size={24}/>}
                            Split the Bill
                        </Button>

                        {result && (
                            <Card className="border-emerald-100 dark:border-emerald-900/30 overflow-hidden">
                                <h3 className="font-bold text-xl mb-4 text-gray-900 dark:text-white">Summary</h3>
                                <div className="space-y-2 text-sm mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                        <span>Subtotal</span>
                                        <span>₹{result.subtotal.toFixed(2)}</span>
                                    </div>
                                    {result.totalGst > 0 && (
                                        <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                            <span>GST</span>
                                            <span>+ ₹{result.totalGst.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {result.totalServiceCharge > 0 && (
                                        <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                            <span>Service Charge</span>
                                            <span>+ ₹{result.totalServiceCharge.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {result.deliveryCharge > 0 && (
                                        <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                            <span>Delivery</span>
                                            <span>+ ₹{result.deliveryCharge.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {result.totalDiscount > 0 && (
                                        <div className="flex justify-between text-emerald-500">
                                            <span>Discount</span>
                                            <span>- ₹{result.totalDiscount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white">
                                        <span>Grand Total</span>
                                        <span>₹{result.grandTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <h3 className="font-bold mb-3 text-gray-900 dark:text-white">Individual Shares</h3>
                                <div className="space-y-3">
                                    {result.shares.map((share, i) => (
                                        <div key={i} className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg flex justify-between items-center">
                                            <span className="font-medium text-gray-900 dark:text-gray-200">{share.name || `Person ${i+1}`}</span>
                                            <span className="font-bold text-emerald-600 dark:text-emerald-400">₹{share.finalAmount.toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Sub-component for Person Items to manage nested fields cleanly
function PersonItems({ control, register, personIndex }: { control: any, register: any, personIndex: number }) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: `persons.${personIndex}.items`
    });

    return (
        <div className="space-y-3">
            {fields.map((item, itemIndex) => (
                <div key={item.id} className="flex gap-2 items-start">
                    <div className="flex-1">
                        <Input 
                            placeholder="Item name" 
                            className="h-10"
                            {...register(`persons.${personIndex}.items.${itemIndex}.name`)} 
                        />
                    </div>
                    <div className="w-24">
                        <Input 
                            type="number" 
                            step="0.01" 
                            placeholder="Price"
                            className="h-10"
                            {...register(`persons.${personIndex}.items.${itemIndex}.price`, { required: true })} 
                        />
                    </div>
                    <div className="w-20">
                        <Input 
                            type="number" 
                            placeholder="Qty"
                            className="h-10"
                            {...register(`persons.${personIndex}.items.${itemIndex}.quantity`, { required: true, min: 1 })} 
                        />
                    </div>
                    {fields.length > 1 && (
                        <button type="button" onClick={() => remove(itemIndex)} className="p-2.5 mt-0.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                            <Trash2 size={16} />
                        </button>
                    )}
                </div>
            ))}
            <button 
                type="button" 
                onClick={() => append({ name: '', price: 0, quantity: 1 })}
                className="text-sm font-medium text-[#aa3bff] hover:text-[#9b2cee] flex items-center gap-1"
            >
                <Plus size={16} /> Add another item
            </button>
        </div>
    );
}
