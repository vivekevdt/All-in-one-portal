import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Lottie from 'lottie-react';
import heroAnimation from '../assets/business-salesman.json';
import { appsData } from '../data/apps';
import '../index.css';

const Home = () => {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredApps = useMemo(() => {
        return appsData.filter(app => {
            const matchesCategory = filter === 'all' || app.category === filter;
            const matchesSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [filter, searchTerm]);

    const categories = [
        { id: 'all', label: 'All Tools' },
        { id: 'hr', label: 'HR & People' },
        { id: 'finance', label: 'Finance' },
        { id: 'ops', label: 'Operations' },
        { id: 'it', label: 'IT & Assets' }
    ];

    // Helper to get color class based on category/app (simplified mapping)
    const getColorClass = (colorName) => {
        // Map tailwind color names to our CSS variables/classes if needed
        // For now, assuming utility classes exist in index.css
        return colorName;
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="border-2 border-slate-800 p-1 px-2 font-bold text-xs tracking-tighter leading-none text-slate-800">
                            ZUARI<br />INDUSTRIES
                        </div>
                        <div className="h-8 w-px bg-slate-200"></div>
                        <h1 className="text-lg font-semibold text-slate-700">Digital Ecosystem</h1>
                    </div>
                    <div className="flex items-center space-x-6 text-sm font-medium text-slate-500">
                        <span className="flex items-center"><i className="fa-solid fa-circle text-green-500 text-[8px] mr-2"></i> System Status: Optimal</span>
                        <button className="bg-slate-100 p-2 rounded-full hover:bg-slate-200 transition-colors">
                            <i className="fa-solid fa-bell text-slate-600"></i>
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero-gradient text-white py-16 px-4">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-1/2 space-y-6">
                        <span className="inline-block px-3 py-1 bg-blue-500/30 rounded-full text-xs font-bold uppercase tracking-widest text-blue-100">Internal Showcase</span>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight">Unified Enterprise Solutions</h2>
                        <p className="text-blue-100 text-lg max-w-lg">
                            A centralized gateway to our in-house built, cross-functional applications designed to drive efficiency, data-transparency, and digital excellence.
                        </p>
                        <div className="flex space-x-4 pt-4">
                            <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-all flex items-center shadow-lg">
                                Explore All Tools <i className="fa-solid fa-arrow-right ml-2"></i>
                            </button>
                            <button className="border border-white/30 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/10 transition-all">
                                Documentation
                            </button>
                        </div>
                    </div>
                    <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
                        {/* Lottie Animation replacing the abstract visual */}
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse"></div>
                            <div className="absolute inset-10 bg-blue-300/20 rounded-full animate-ping"></div>
                            <div className="relative z-10 w-full h-full filter drop-shadow-2xl">
                                <Lottie animationData={heroAnimation} loop={true} className="w-full h-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-sm font-medium">Built & Maintained by the Zuari Digital Transformation Team</p>
                    <p className="text-xs mt-2 opacity-60">© 2024 Zuari Industries Limited. Internal Use Only.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
