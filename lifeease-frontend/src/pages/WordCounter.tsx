import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { FileText } from 'lucide-react';

export function WordCounter() {
    const [text, setText] = useState('');
    const [stats, setStats] = useState({
        words: 0,
        chars: 0,
        charsNoSpace: 0,
        paragraphs: 0,
        readingTime: 0
    });

    useEffect(() => {
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const chars = text.length;
        const charsNoSpace = text.replace(/\s/g, '').length;
        const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0).length;
        const readingTime = Math.ceil(words / 200); // 200 words per minute average

        setStats({ words, chars, charsNoSpace, paragraphs, readingTime });
    }, [text]);

    return (
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gray-500/10 text-gray-500">
                        <FileText size={28} />
                    </div>
                    Word Counter
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Instantly count words, characters, and reading time.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-6">
                <Card className="p-4 text-center bg-gray-50 dark:bg-gray-800/50">
                    <div className="text-3xl font-bold text-[#aa3bff]">{stats.words}</div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Words</div>
                </Card>
                <Card className="p-4 text-center bg-gray-50 dark:bg-gray-800/50">
                    <div className="text-3xl font-bold text-emerald-500">{stats.chars}</div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Characters</div>
                </Card>
                <Card className="p-4 text-center bg-gray-50 dark:bg-gray-800/50">
                    <div className="text-3xl font-bold text-blue-500">{stats.paragraphs}</div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Paragraphs</div>
                </Card>
                <Card className="p-4 text-center bg-gray-50 dark:bg-gray-800/50">
                    <div className="text-3xl font-bold text-amber-500">{stats.readingTime}</div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Min Read</div>
                </Card>
            </div>

            <Card className="p-0 overflow-hidden">
                <textarea 
                    className="w-full h-96 p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 resize-none focus:outline-none"
                    placeholder="Type or paste your text here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </Card>
        </div>
    );
}
