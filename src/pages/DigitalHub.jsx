import React, { useState, useMemo } from 'react';
import '../index.css';
import { appsData } from '../data/apps';
import Header from '../components/Header';
import Footer from '../components/Footer';

const DigitalHub = () => {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredApps = useMemo(() => {
        return appsData.filter(app => {
            const matchesFilter = filter === 'all' || app.cat === filter;
            const matchesSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.desc.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesFilter && matchesSearch;
        });
    }, [filter, searchTerm]);

    const getFilterText = () => {
        if (filter === 'all') return `Showing all ${filteredApps.length} applications`;
        return `Showing ${filteredApps.length} ${filter.replace('-', ' ')} tools`;
    };

    return (
        <div className="bg-slate-50 min-h-screen flex flex-col">
            <Header />
            {/* Hero Section */}
            <section className="hero-gradient text-white py-16 px-4">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-3/5 space-y-6">
                        <span className="inline-block px-3 py-1 bg-blue-500/30 rounded-full text-xs font-bold uppercase tracking-widest">Enterprise Ecosystem</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Consolidated Digital Portfolio</h2>
                        <p className="text-blue-100 text-lg max-w-xl">
                            A unified gateway for stakeholders to access, monitor, and manage the full suite of in-house applications powering Zuari Industries Limited.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <div className="flex items-center bg-white/10 px-4 py-2 rounded-lg border border-white/10">
                                <span className="text-3xl font-bold mr-3">{appsData.length}+</span>
                                <span className="text-xs uppercase opacity-70 leading-tight">Live<br />Applications</span>
                            </div>
                            <div className="flex items-center bg-white/10 px-4 py-2 rounded-lg border border-white/10">
                                <span className="text-3xl font-bold mr-3">5</span>
                                <span className="text-xs uppercase opacity-70 leading-tight">Key Business<br />Functions</span>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-2/5 mt-12 md:mt-0 flex justify-center">
                        <div className="relative w-64 h-64 md:w-80 md:h-80">
                            <div className="absolute inset-0 bg-blue-400/10 rounded-full animate-pulse"></div>
                            <div className="absolute inset-10 bg-white/5 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center border border-white/20 shadow-2xl">
                                <i className="fa-solid fa-microchip text-6xl text-blue-300 mb-4"></i>
                                <span className="text-xs font-bold tracking-widest opacity-60">ZIL DIGITAL</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* App Gallery Section */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-20 relative z-10">
                {/* Controls */}
                <div className="bg-white rounded-xl shadow-xl p-6 mb-12 border border-slate-100">
                    <div className="flex flex-col space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                            {/* Search */}
                            <div className="relative w-full md:w-1/3">
                                <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                <input
                                    type="text"
                                    placeholder="Search applications..."
                                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            {/* Stats summary */}
                            <div className="text-sm font-medium text-slate-500 italic">
                                {getFilterText()}
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: 'all', label: 'All Ecosystem' },
                                { id: 'ai-strategy', label: 'AI & Strategy' },
                                { id: 'hr', label: 'HR & People' },
                                { id: 'finance', label: 'Finance' },
                                { id: 'ops', label: 'Operations' },
                                { id: 'it', label: 'IT & Assets' }
                            ].map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setFilter(cat.id)}
                                    className={`filter-btn px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-bold transition-all ${filter === cat.id ? 'active' : 'hover:bg-slate-100'}`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {filteredApps.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredApps.map(app => (
                            <div key={app.id} className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm card-hover flex flex-col group h-full">
                                <div className={`h-32 ${app.col} flex items-center justify-center relative overflow-hidden`}>
                                    <div className="absolute inset-0 opacity-10 flex flex-wrap gap-2 p-2 transform -rotate-12 scale-150">
                                        {Array(8).fill(0).map((_, i) => (
                                            <i key={i} className={`fa-solid ${app.icon} text-xl`}></i>
                                        ))}
                                    </div>
                                    <i className={`fa-solid ${app.icon} text-white text-4xl drop-shadow-lg relative z-10 transition-transform duration-500 group-hover:scale-110`}></i>
                                </div>
                                <div className="p-5 flex-grow flex flex-col">
                                    <div className="flex flex-col mb-3">
                                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mb-1">
                                            {app.cat.replace('-', ' ')}
                                        </span>
                                        <h3 className="font-bold text-lg text-slate-800 leading-tight group-hover:text-blue-900 transition-colors">{app.title}</h3>
                                    </div>
                                    <p className="text-slate-500 text-xs line-clamp-2 mb-4 flex-grow">
                                        {app.desc}
                                    </p>
                                    <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-400 font-medium">v2.4.0</span>
                                        <a href="#" className="flex items-center font-bold text-xs text-blue-800 hover:text-blue-600 transition-colors">
                                            <span className="mr-2">LAUNCH</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="text-center py-20">
                        <i className="fa-solid fa-magnifying-glass-chart text-6xl text-slate-200 mb-4"></i>
                        <h3 className="text-xl font-bold text-slate-600">No tools match your criteria</h3>
                        <p className="text-slate-400">Try a different search term or business category.</p>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default DigitalHub;
