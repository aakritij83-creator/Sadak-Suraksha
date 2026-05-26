import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const translations = {
    en: { title: "Public Transparency Data", sub: "Official real-time statistics covering road repair initiatives sanctioned by governmental authorities.", total: "Total Registered Logs", fixed: "Verified Repairs", pending: "Awaiting Action", progress: "Under Construction", gallery: "Verified Imagery", gallerySub: "Direct comparison of field operations before and after intervention.", before: "Prior to Repair", after: "Post Repair Actions", loading: "Connecting to secure registry..." },
    hi: { title: "सार्वजनिक डेटा", sub: "सरकारी अधिकारियों द्वारा स्वीकृत सड़क मरम्मत पहलों पर आधिकारिक रीयल-टाइम आँकड़े।", total: "कुल दर्ज मामले", fixed: "सत्यापित मरम्मत", pending: "कार्रवाई की प्रतीक्षा", progress: "निर्माणाधीन", gallery: "सत्यापित इमेजरी", gallerySub: "हस्तक्षेप से पहले और बाद के फील्ड ऑपरेशंस की तुलना।", before: "मरम्मत से पहले", after: "मरम्मत के बाद", loading: "सुरक्षित रजिस्ट्री से कनेक्ट हो रहा है..." },
    ta: { title: "பொது தரவு", sub: "நிகழ்நேர புள்ளிவிவரங்கள்.", total: "பதிவுகள்", fixed: "சரிசெய்யப்பட்டது", pending: "நிலுவையில்", progress: "கட்டுமானத்தில்", gallery: "கேலரி", gallerySub: "முன் மற்றும் பின்.", before: "முன்", after: "பின்", loading: "இணைக்கிறது..." },
    te: { title: "పబ్లిక్ డేటా", sub: "అధికారిక రియల్ టైమ్ గణాంకాలు.", total: "మొత్తం లాగ్‌లు", fixed: "పరిష్కరించబడింది", pending: "చర్య కోసం వేచి ఉంది", progress: "నిర్మాణంలో", gallery: "గ్యాలరీ", gallerySub: "పోలిక.", before: "ముందు", after: "తరువాత", loading: "కనెక్ట్ అవుతోంది..." },
    mr: { title: "सार्वजनिक डेटा", sub: "अधिकृत रिअल-टाइम आकडेवारी.", total: "नोंदणीकृत", fixed: "दुरुस्त केलेले", pending: "कृतीची प्रतीक्षा", progress: "निर्माणाधीन", gallery: "गॅलरी", gallerySub: "तुलना.", before: "पूर्वी", after: "नंतर", loading: "कनेक्ट करत आहे..." },
    bn: { title: "পাবলিক ডেটা", sub: "অফিসিয়াল পরিসংখ্যান।", total: "মোট রিপোর্ট", fixed: "যাচাই মেরামত", pending: "অপেক্ষমান", progress: "চলছে", gallery: "গ্যালারি", gallerySub: "তুলনা।", before: "আগে", after: "পরে", loading: "সংযোগ করা হচ্ছে..." },
    ur: { title: "عوامی ڈیٹا", sub: "سرکاری اعدادوشمار۔", total: "اندراجات", fixed: "تصدیق شدہ مرمت", pending: "کارروائی کا منتظر", progress: "زیر تعمیر", gallery: "گیلری", gallerySub: "موازنہ۔", before: "پہلے", after: "بعد", loading: "منسلک ہو رہا ہے..." }
};

const PublicDashboard = () => {
    const { lang } = useLanguage();
    const t = translations[lang] || translations.en;

    const [stats, setStats] = useState({ total_reports: 0, fixed_count: 0, pending_count: 0, in_progress_count: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('http://localhost:5000/complaints/stats');
                const json = await response.json();
                if (json.success && json.data) {
                    setStats({
                        total_reports: parseInt(json.data.total_reports) || 0,
                        fixed_count: parseInt(json.data.fixed_count) || 0,
                        pending_count: parseInt(json.data.pending_count) || 0,
                        in_progress_count: parseInt(json.data.in_progress_count) || 0
                    });
                }
            } catch (err) {
                console.error("Failed to fetch real stats.");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full relative">

            <div className="border-b border-slate-800 pb-6 sm:pb-8 mb-8 sm:mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10 w-full mt-4">
                <div className="max-w-2xl">
                    <p className="text-orange-500 font-black tracking-[0.2em] text-[10px] sm:text-xs mb-2 uppercase flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span> Official Public Record
                    </p>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-none">{t.title}</h1>
                    <p className="text-slate-400 mt-4 text-sm sm:text-base font-medium leading-relaxed">{t.sub}</p>
                </div>
                <div className="w-full md:w-auto bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between md:flex-col md:items-end md:justify-end shrink-0 shadow-lg">
                    <p className="text-slate-500 text-[10px] sm:text-xs font-black uppercase tracking-widest hidden md:block">System Status</p>
                    <div className="flex items-center gap-2.5">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-green-400 font-bold text-xs sm:text-sm uppercase tracking-wide">Live Monitoring Active</span>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="w-full text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur-sm">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500 mb-4"></div>
                    <div className="text-brand-500 font-bold uppercase tracking-widest text-sm">{t.loading}</div>
                </div>
            ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-16">
                    <div className="bg-slate-900 border-l-4 border-slate-500 rounded-lg p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-slate-400 transition">
                        <p className="text-slate-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 z-10 relative">{t.total}</p>
                        <span className="text-3xl sm:text-5xl font-black text-white font-mono tracking-tighter z-10 relative">{String(stats.total_reports).padStart(4, '0')}</span>
                        <div className="absolute right-0 bottom-0 text-slate-800/20 group-hover:text-slate-700/20 transition transform rotate-12 scale-[3] pointer-events-none w-20 h-20 origin-bottom-right">
                            <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" /></svg>
                        </div>
                    </div>

                    <div className="bg-slate-900 border-l-4 border-red-500 rounded-lg p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-red-400 transition">
                        <p className="text-red-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 z-10 relative">{t.pending}</p>
                        <span className="text-3xl sm:text-5xl font-black text-white font-mono tracking-tighter z-10 relative">{String(stats.pending_count).padStart(4, '0')}</span>
                    </div>

                    <div className="bg-slate-900 border-l-4 border-yellow-500 rounded-lg p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-yellow-400 transition">
                        <p className="text-yellow-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 z-10 relative">{t.progress}</p>
                        <span className="text-3xl sm:text-5xl font-black text-white font-mono tracking-tighter z-10 relative">{String(stats.in_progress_count).padStart(4, '0')}</span>
                    </div>

                    <div className="bg-slate-900 border-l-4 border-brand-500 rounded-lg p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-brand-400 transition">
                        <p className="text-brand-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 z-10 relative">{t.fixed}</p>
                        <span className="text-3xl sm:text-5xl font-black text-white font-mono tracking-tighter z-10 relative">{String(stats.fixed_count).padStart(4, '0')}</span>
                    </div>
                </div>
            )}

            <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 p-6 sm:p-10 relative w-full overflow-hidden">
                <h2 className="text-xl sm:text-2xl font-black text-white mb-2 uppercase tracking-wide relative z-10 flex items-center gap-3">
                    <svg className="w-6 h-6 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {t.gallery}
                </h2>
                <p className="text-slate-400 mb-8 sm:mb-10 text-xs sm:text-sm font-medium uppercase tracking-widest relative z-10">{t.gallerySub}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 relative z-10">
                    <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col group hover:border-slate-600 transition">
                        <div className="p-3 border-b border-slate-800 bg-slate-900 flex justify-between items-center">
                            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">{t.before}</span>
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        </div>
                        <div className="aspect-video flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMwZjE3MmEiPjwvcmVjdD48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMWUwMjMyIj48L3JlY3Q+PC9zdmc+')] opacity-50 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-slate-600 font-bold text-xs uppercase tracking-widest bg-slate-950 px-4 py-2 rounded-md border border-slate-800 shadow-md">No Data Imaged</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col group hover:border-brand-500/50 transition">
                        <div className="p-3 border-b border-slate-800 bg-slate-900 flex justify-between items-center">
                            <span className="text-brand-400 font-bold text-xs uppercase tracking-widest">{t.after}</span>
                            <span className="w-2 h-2 rounded-full bg-brand-500"></span>
                        </div>
                        <div className="aspect-video flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMwZjE3MmEiPjwvcmVjdD48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMTY2NTM0Ij48L3JlY3Q+PC9zdmc+')] opacity-50 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-brand-600/50 font-bold text-xs uppercase tracking-widest bg-brand-950 px-4 py-2 rounded-md border border-brand-900 shadow-md">Pending Validation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PublicDashboard;
