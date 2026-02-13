import React from 'react';
import '../index.css';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-500 py-12 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-6 md:space-y-0">
                <div>
                    <p className="text-white font-bold mb-1">ZUARI INDUSTRIES LIMITED</p>
                    <p className="text-xs">Digital Transformation & Strategy Department</p>
                </div>
                <div className="flex space-x-6 text-xl">
                    <i className="fa-brands fa-linkedin-in hover:text-white cursor-pointer transition-colors"></i>
                    <i className="fa-solid fa-globe hover:text-white cursor-pointer transition-colors"></i>
                    <i className="fa-solid fa-envelope hover:text-white cursor-pointer transition-colors"></i>
                </div>
                <p className="text-xs">© 2024 ZIL. Internal Stakeholder Portal.</p>
            </div>
        </footer>
    );
};

export default Footer;
