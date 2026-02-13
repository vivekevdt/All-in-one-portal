import React from 'react';
import '../index.css';

const Header = () => {
    return (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="border-2 border-blue-900 p-1 px-3 font-bold text-sm tracking-widest text-blue-900">
                        ZUARI INDUSTRIES LIMITED
                    </div>
                    <div className="h-8 w-px bg-slate-200"></div>
                    <h1 className="text-lg font-semibold text-slate-700 hidden sm:block">Digital Transformation Hub</h1>
                </div>
                <div className="flex items-center space-x-6 text-sm font-medium text-slate-500">
                    <span className="flex items-center"><i className="fa-solid fa-circle text-green-500 text-[8px] mr-2"></i> Systems Active</span>
                    <button className="bg-slate-100 p-2 rounded-full hover:bg-slate-200 transition-colors relative">
                        <i className="fa-solid fa-bell"></i>
                        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
