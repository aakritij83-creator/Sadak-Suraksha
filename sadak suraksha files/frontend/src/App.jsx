import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import ReportPothole from './pages/ReportPothole';
import AdminDashboard from './pages/AdminDashboard';
import PublicDashboard from './pages/PublicDashboard';
import TrackReports from './pages/TrackReports';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ComplaintProvider, useComplaints } from './context/ComplaintContext';
import { AuthProvider, useAuth } from './context/AuthContext';

const translations = {
    en: { dashboard: "Dashboard", report: "Report", track: "Track Issues", login: "Authority Login", alerts: "System Alerts", new: "2 New" },
    hi: { dashboard: "डैशबोर्ड", report: "रिपोर्ट", track: "शिकायतें ट्रैक करें", login: "लॉगिन", alerts: "सिस्टम अलर्ट", new: "2 नए" },
    ta: { dashboard: "டாஷ்போர்டு", report: "புகார்", track: "கண்காணிப்பு", login: "உள்நுழை", alerts: "எச்சரிக்கைகள்", new: "2 புதிய" },
    te: { dashboard: "డాష్‌బోర్డ్", report: "నివేదిక", track: "ట్రాక్ చేయండి", login: "లాగిన్", alerts: "హెచ్చరికలు", new: "2 కొత్త" },
    mr: { dashboard: "डॅशबोर्ड", report: "तक्रार", track: "मागोवा घ्या", login: "लॉगिन", alerts: "अलर्ट", new: "२ नवीन" },
    bn: { dashboard: "ড্যাশবোর্ড", report: "রিপোর্ট", track: "ট্র্যাক করুন", login: "লগইন", alerts: "সিস্টেম অ্যালার্ট", new: "২ নতুন" },
    ur: { dashboard: "ڈیش بورڈ", report: "رپورٹ", track: "ٹریک کریں", login: "لاگ ان", alerts: "سسٹم الرٹس", new: "2 نئے" }
};

const Notifications = () => {
    const { lang } = useLanguage();
    const t = translations[lang] || translations.en;
    const [open, setOpen] = useState(false);
    const dropRef = useRef(null);
    const { notifications, clearNotifications } = useComplaints();
    const { isAuthenticated } = useAuth();

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropRef.current && !dropRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropRef}>
            <button onClick={() => setOpen(!open)} className="relative p-2 text-slate-400 hover:text-white transition focus:outline-none bg-slate-800/50 hover:bg-slate-800 rounded-full mt-1 sm:mt-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                <span className="absolute top-1.5 right-2 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500 border-2 border-slate-900"></span>
                </span>
            </button>

            {open && (
                <div className="absolute right-0 mt-3 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-[100] overflow-hidden transform origin-top-right transition-all">
                    <div className="p-4 bg-slate-950 border-b border-slate-800 font-bold text-white text-sm flex justify-between items-center tracking-wide uppercase">
                        {t.alerts} {notifications.length > 0 && <span className="text-brand-400 text-[10px] py-1 px-2.5 bg-brand-500/10 rounded-lg border border-brand-500/20">{notifications.length} {t.new}</span>}
                    </div>
                    <div className="max-h-72 overflow-y-auto custom-scrollbar">
                        {notifications.length === 0 ? (
                            <div className="p-6 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">No Active Intel</div>
                        ) : (
                            notifications.map(notif => (
                                <div key={notif.id} className="p-4 border-b border-slate-800 hover:bg-slate-800/50 transition cursor-pointer group">
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className={`text-[10px] font-black uppercase tracking-widest text-${notif.color} flex items-center gap-1.5`}><span className={`w-1.5 h-1.5 rounded-full bg-${notif.color} shadow-[0_0_8px_currentColor]`}></span> {notif.title}</span>
                                        <span className="text-[10px] text-slate-500 font-bold">{notif.time}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-300 font-medium leading-snug group-hover:text-white transition">{notif.msg}</p>
                                </div>
                            ))
                        )}
                    </div>
                    {notifications.length > 0 && (
                        <div className="p-2 border-t border-slate-800 text-center">
                            {isAuthenticated ? (
                                <button onClick={clearNotifications} className="text-[10px] sm:text-xs text-brand-500 font-bold uppercase tracking-widest hover:text-brand-400 p-2 transition">Clear Operational Deck</button>
                            ) : (
                                <span className="text-[8px] sm:text-[10px] text-slate-500 font-black uppercase tracking-widest p-2 flex items-center justify-center gap-1.5 opacity-50 select-none">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                                    Clearance: Authority Only
                                </span>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const HeaderRoutes = () => {
    const { lang, setLang } = useLanguage();
    const t = translations[lang] || translations.en;

    return (
        <header className="bg-slate-900 shadow-xl border-b border-slate-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-auto py-3 sm:py-0 sm:h-16 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
                <Link to="/" className="text-xl font-extrabold text-brand-500 flex items-center gap-2 drop-shadow-md tracking-tight hover:scale-105 transition transform">
                    🛣️ Sadak Suraksha
                </Link>

                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto overflow-x-visible pb-1 sm:pb-0">
                    <nav className="flex items-center gap-4 sm:gap-6 whitespace-nowrap bg-slate-950/50 sm:bg-transparent px-4 py-2 sm:p-0 rounded-xl sm:rounded-none">
                        <Link to="/stats" className="text-xs sm:text-sm text-slate-400 hover:text-white font-bold transition tracking-wide uppercase">{t.dashboard}</Link>
                        <Link to="/report" className="text-xs sm:text-sm text-slate-400 hover:text-white font-bold transition tracking-wide uppercase">{t.report}</Link>
                        <Link to="/track" className="text-xs sm:text-sm text-slate-400 hover:text-white font-bold transition tracking-wide uppercase">{t.track}</Link>
                        <Link to="/admin" className="text-[10px] sm:text-xs text-brand-400 hover:text-brand-300 font-black border border-brand-500/50 px-3 py-1.5 rounded-md transition tracking-widest uppercase bg-brand-500/5">{t.login}</Link>
                    </nav>

                    <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>

                    <div className="flex items-center justify-between gap-4 w-full sm:w-auto z-50 relative">
                        <select
                            value={lang}
                            onChange={(e) => setLang(e.target.value)}
                            className="bg-slate-950 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold rounded-lg px-2 flex-shrink-0 py-2 focus:ring-1 focus:ring-brand-500 outline-none w-full sm:w-auto text-center sm:text-left shadow-sm cursor-pointer"
                        >
                            <option value="en">ENG</option>
                            <option value="hi">HIN</option>
                            <option value="ta">TAM</option>
                            <option value="te">TEL</option>
                            <option value="mr">MAR</option>
                            <option value="bn">BEN</option>
                            <option value="ur">URD</option>
                        </select>
                        <Notifications />
                    </div>
                </div>
            </div>
        </header>
    );
};

import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return children;
};

function App() {
    return (
        <AuthProvider>
            <ComplaintProvider>
                <LanguageProvider>
                    <Router>
                        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans transition-colors duration-300">
                            <HeaderRoutes />
                            <main className="flex-1 flex flex-col w-full h-full relative z-0">
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/stats" element={<PublicDashboard />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/report" element={<ReportPothole />} />
                                    <Route path="/track" element={<TrackReports />} />
                                    <Route path="/admin" element={
                                        <ProtectedRoute>
                                            <AdminDashboard />
                                        </ProtectedRoute>
                                    } />
                                </Routes>
                            </main>
                        </div>
                    </Router>
                </LanguageProvider>
            </ComplaintProvider>
        </AuthProvider>
    );
}

export default App;
