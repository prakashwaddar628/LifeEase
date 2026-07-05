import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES, TOOLS } from '../data/tools';
import { Card } from '../components/ui/Card';
import { ChevronRight } from 'lucide-react';

export function CategoryPage() {
    const { categoryId } = useParams();
    
    const category = CATEGORIES.find(c => c.id === categoryId);
    const categoryTools = TOOLS.filter(t => t.categoryId === categoryId);

    if (!category) {
        return <div className="text-center py-20 text-gray-500">Category not found</div>;
    }

    return (
        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-10 flex flex-col items-center text-center">
                <div className={`p-4 rounded-full ${category.bg} ${category.color} mb-4 inline-block`}>
                    <category.icon size={40} />
                </div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{category.name} Tools</h1>
                <p className="text-gray-600 dark:text-gray-400">Explore our collection of {category.name.toLowerCase()} calculators and utilities.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTools.map((tool) => (
                    <Link key={tool.id} to={tool.path}>
                        <Card className="group hover:border-[#aa3bff]/50 hover:shadow-lg hover:shadow-[#aa3bff]/5 transition-all duration-300 h-full flex flex-col cursor-pointer">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 group-hover:bg-[#aa3bff]/10 group-hover:text-[#aa3bff] transition-colors">
                                    <tool.icon size={24} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#aa3bff] transition-colors">{tool.title}</h3>
                                </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 flex-1">{tool.desc}</p>
                            <div className="mt-6 flex items-center text-[#aa3bff] font-medium text-sm group/link">
                                Open Tool <ChevronRight size={16} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
            
            {categoryTools.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    Tools for this category are currently under development. Check back soon!
                </div>
            )}
        </div>
    );
}
