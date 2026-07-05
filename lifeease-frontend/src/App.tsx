import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { CategoryPage } from './pages/CategoryPage';
import { SmartBillSplitter } from './pages/SmartBillSplitter';
import { FuelCostCalculator } from './pages/FuelCostCalculator';
import { EMICalculator } from './pages/EMICalculator';
import { BMICalculator } from './pages/BMICalculator';
import { PasswordGenerator } from './pages/PasswordGenerator';
import { WordCounter } from './pages/WordCounter';
import { CGPACalculator } from './pages/CGPACalculator';
import { GSTCalculator } from './pages/GSTCalculator';
import { AgeCalculator } from './pages/AgeCalculator';
import { QRGenerator } from './pages/QRGenerator';
import { PercentageCalculator } from './pages/PercentageCalculator';
import { CurrencyConverter } from './pages/CurrencyConverter';
import { ComingSoon } from './pages/ComingSoon';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="category/:categoryId" element={<CategoryPage />} />
                    
                    <Route path="finance/bill-splitter" element={<SmartBillSplitter />} />
                    <Route path="finance/emi" element={<EMICalculator />} />
                    <Route path="finance/gst" element={<GSTCalculator />} />
                    
                    <Route path="travel/fuel-cost" element={<FuelCostCalculator />} />
                    
                    <Route path="health/bmi" element={<BMICalculator />} />
                    
                    <Route path="student/cgpa" element={<CGPACalculator />} />
                    <Route path="student/percentage" element={<PercentageCalculator />} />
                    
                    <Route path="converters/currency" element={<CurrencyConverter />} />
                    
                    <Route path="utilities/password-generator" element={<PasswordGenerator />} />
                    <Route path="utilities/word-counter" element={<WordCounter />} />
                    <Route path="utilities/age-calculator" element={<AgeCalculator />} />
                    <Route path="utilities/qr" element={<QRGenerator />} />
                    
                    {/* Catch-all route for unimplemented tools */}
                    <Route path="*" element={<ComingSoon />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
