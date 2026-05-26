import React from 'react';
import { Link } from 'react-router-dom';
import Map from '../components/Map';

const Home = () => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
            {/* Background glow effects - Saffron & Green logic for India */}
            <div className="absolute top-20 right-10 w-96 h-96 bg-orange-500 rounded-full mix-blend-screen filter blur-[128px] opacity-15 animate-blob pointer-events-none"></div>
            <div className="absolute top-60 left-10 w-96 h-96 bg-brand-600 rounded-full mix-blend-screen filter blur-[128px] opacity-15 animate-blob animation-delay-2000 pointer-events-none"></div>

            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight relative z-10 leading-tight">
                Help Build a Safer <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-brand-500 drop-shadow-sm">India</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mb-12 relative z-10 font-medium leading-relaxed">
                Report potholes to your local municipal corporation instantly. Navigate national highways and city roads safely with our AI-powered tracking map.
            </p>

            <div className="flex gap-4 relative z-10">
                <Link to="/report" className="bg-gradient-to-r from-orange-500 to-brand-600 hover:from-orange-600 hover:to-brand-700 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-orange-500/20 transition duration-300 transform hover:-translate-y-1">
                    Report a Pothole
                </Link>
                <Link to="/login" className="bg-slate-800/80 hover:bg-slate-700/80 backdrop-blur text-white font-bold py-4 px-8 rounded-2xl shadow-xl border border-slate-700 transition duration-300 transform hover:-translate-y-1">
                    Staff Login
                </Link>
            </div>

            <div className="mt-20 w-full max-w-5xl bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden h-[500px] flex flex-col relative z-10 ring-1 ring-white/5">
                <div className="bg-slate-900 border-b border-slate-800 p-4 shrink-0 flex items-center justify-between">
                    <span className="font-bold text-slate-300">Live Pothole Map (India)</span>
                    <span className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-red-500 border border-red-500/20"></span> High
                        <span className="w-2 h-2 rounded-full bg-orange-500 border border-orange-500/20 ml-2"></span> Medium
                        <span className="w-2 h-2 rounded-full bg-brand-500 border border-brand-500/20 ml-2"></span> Fixed
                    </span>
                </div>
                <div className="flex-1 w-full bg-slate-950 relative z-0">
                    <Map />
                </div>
            </div>
        </div>
    );
};

export default Home;
