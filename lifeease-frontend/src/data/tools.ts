import { Receipt, MapPin, Activity, GraduationCap, Calculator, Settings, Code, FileText, Lock, Clock, IndianRupee, Thermometer, Ruler, Database, FastForward, QrCode } from 'lucide-react';

export const CATEGORIES = [
    { id: 'finance', name: 'Finance', icon: Receipt, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { id: 'travel', name: 'Travel', icon: MapPin, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'health', name: 'Health', icon: Activity, color: 'text-rose-500', bg: 'bg-rose-500/10' },
    { id: 'student', name: 'Student', icon: GraduationCap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { id: 'converters', name: 'Converters', icon: Calculator, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { id: 'utilities', name: 'Utilities', icon: Settings, color: 'text-gray-500', bg: 'bg-gray-500/10' },
];

export const TOOLS = [
    // Finance
    { id: 'smart-bill-splitter', title: 'Smart Bill Splitter', desc: 'Split bills with GST, service charge, and discounts effortlessly.', path: '/finance/bill-splitter', categoryId: 'finance', icon: Receipt, featured: true },
    { id: 'emi-calculator', title: 'EMI Calculator', desc: 'Calculate your Equated Monthly Installment for loans.', path: '/finance/emi', categoryId: 'finance', icon: Calculator, featured: false },
    { id: 'gst-calculator', title: 'GST Calculator', desc: 'Add or remove GST from a given amount.', path: '/finance/gst', categoryId: 'finance', icon: IndianRupee, featured: false },
    
    // Travel
    { id: 'fuel-cost-calculator', title: 'Fuel Cost Calculator', desc: 'Estimate trip cost based on distance and fuel mileage.', path: '/travel/fuel-cost', categoryId: 'travel', icon: MapPin, featured: true },
    
    // Health
    { id: 'bmi-calculator', title: 'BMI Calculator', desc: 'Check your Body Mass Index.', path: '/health/bmi', categoryId: 'health', icon: Activity, featured: false },
    
    // Student
    { id: 'cgpa-calculator', title: 'CGPA Calculator', desc: 'Calculate your cumulative grade point average.', path: '/student/cgpa', categoryId: 'student', icon: GraduationCap, featured: false },
    { id: 'attendance-calculator', title: 'Attendance Calculator', desc: 'Find out how many classes you can bunk.', path: '/student/attendance', categoryId: 'student', icon: Clock, featured: false },
    { id: 'percentage-calculator', title: 'Percentage Calculator', desc: 'Calculate percentages in multiple ways.', path: '/student/percentage', categoryId: 'student', icon: Calculator, featured: false },
    
    // Converters
    { id: 'currency-converter', title: 'Currency Converter', desc: 'Live exchange rates for global currencies.', path: '/converters/currency', categoryId: 'converters', icon: IndianRupee, featured: false },
    { id: 'length-converter', title: 'Length Converter', desc: 'Convert meters, feet, inches, etc.', path: '/converters/length', categoryId: 'converters', icon: Ruler, featured: false },
    { id: 'temperature-converter', title: 'Temperature Converter', desc: 'Celsius, Fahrenheit, and Kelvin.', path: '/converters/temperature', categoryId: 'converters', icon: Thermometer, featured: false },
    { id: 'storage-converter', title: 'Storage Converter', desc: 'Bytes, KB, MB, GB, TB.', path: '/converters/storage', categoryId: 'converters', icon: Database, featured: false },
    { id: 'speed-converter', title: 'Speed Converter', desc: 'km/h, mph, m/s.', path: '/converters/speed', categoryId: 'converters', icon: FastForward, featured: false },
    
    // Utilities
    { id: 'password-generator', title: 'Password Generator', desc: 'Create strong, secure passwords.', path: '/utilities/password-generator', categoryId: 'utilities', icon: Lock, featured: false },
    { id: 'age-calculator', title: 'Age Calculator', desc: 'Calculate your exact age in years, months, and days.', path: '/utilities/age-calculator', categoryId: 'utilities', icon: Settings, featured: false },
    { id: 'word-counter', title: 'Word Counter', desc: 'Count words, characters, and paragraphs.', path: '/utilities/word-counter', categoryId: 'utilities', icon: FileText, featured: false },
    { id: 'qr-generator', title: 'QR Code Generator', desc: 'Convert text or URLs to QR codes.', path: '/utilities/qr', categoryId: 'utilities', icon: QrCode, featured: false },
    { id: 'text-case', title: 'Text Case Converter', desc: 'UPPERCASE, lowercase, Title Case.', path: '/utilities/text-case', categoryId: 'utilities', icon: Code, featured: false }
];
