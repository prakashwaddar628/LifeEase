import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { ChevronRight, Search } from 'lucide-react';
import { CATEGORIES, TOOLS } from '../data/tools';

export function Home() {
    const featuredTools = TOOLS.filter(t => t.featured);

    return (
        <div className="flex flex-col gap-16 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Hero Section */}
            <section className="text-center pt-12 md:pt-20 px-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#aa3bff]/10 text-[#aa3bff] font-medium text-sm mb-6 border border-[#aa3bff]/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#aa3bff] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#aa3bff]"></span>
                    </span>
                    LifeEase v1.0 is live!
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                    Everyday tools for <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#aa3bff] to-[#60a5fa]">
                        everyday life.
                    </span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
                    A collection of beautifully designed calculators and utilities. Free, fast, and completely ads-free.
                </p>
                
                <div className="max-w-xl mx-auto relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#aa3bff] to-[#60a5fa] rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                    <div className="relative flex items-center bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-2">
                        <Search className="text-gray-400 ml-3" size={24} />
                        <input 
                            type="text" 
                            placeholder="Search for a tool (e.g., BMI, EMI, Bill Split)..." 
                            className="w-full bg-transparent px-4 py-3 outline-none text-gray-800 dark:text-gray-200 text-lg placeholder:text-gray-400"
                        />
                    </div>
                </div>
            </section>

            {/* Featured Tools */}
            <section>
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Tools</h2>
                        <p className="text-gray-500 dark:text-gray-400">Our most popular utilities</p>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredTools.map((tool) => {
                        const category = CATEGORIES.find(c => c.id === tool.categoryId);
                        return (
                            <Link key={tool.path} to={tool.path}>
                                <Card className="group hover:border-[#aa3bff]/50 hover:shadow-lg hover:shadow-[#aa3bff]/5 transition-all duration-300 h-full flex flex-col cursor-pointer">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 group-hover:bg-[#aa3bff]/10 group-hover:text-[#aa3bff] transition-colors">
                                            <tool.icon size={24} />
                                        </div>
                                        <div className="flex-1">
                                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{category?.name}</span>
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#aa3bff] transition-colors">{tool.title}</h3>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 flex-1">{tool.desc}</p>
                                    <div className="mt-6 flex items-center text-[#aa3bff] font-medium text-sm group/link">
                                        Use Tool <ChevronRight size={16} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                                    </div>
                                </Card>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* Categories */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {CATEGORIES.map((cat) => (
                        <Link key={cat.id} to={`/category/${cat.id}`}>
                            <Card className="p-4 h-full flex flex-col items-center justify-center gap-3 hover:scale-105 hover:border-[#aa3bff]/50 hover:shadow-lg hover:shadow-[#aa3bff]/10 transition-all cursor-pointer">
                                <div className={`p-4 rounded-full ${cat.bg} ${cat.color}`}>
                                    <cat.icon size={28} />
                                </div>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{cat.name}</span>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
