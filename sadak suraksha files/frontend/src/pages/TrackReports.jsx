import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useComplaints } from '../context/ComplaintContext';

const translations = {
    en: { title: "Track Infrastructure Updates", subtitle: "Real-time municipal logistics and engineering assignments.", search: "Search by Log ID or Grid Location...", results: "Logistical Chains Found", all: "All Deployments", act: "Active", com: "Completed" },
    hi: { title: "अद्यतन ट्रैक करें", subtitle: "नगरपालिका रसद और असाइनमेंट।", search: "लॉग आईडी या स्थान से खोजें...", results: "लॉजिस्टिक चेन मिले", all: "सभी परिनियोजन", act: "सक्रिय", com: "पूर्ण" },
    ta: { title: "கண்காணிப்பு அளவீடுகள்", subtitle: "நிகழ்நேர தளவாடங்கள்.", search: "ஐடி மூலம் தேடுக...", results: "முடிவுகள்", all: "அனைத்தும்", act: "செயலில்", com: "முடிந்தது" },
    te: { title: "నవీకరణలను ట్రాక్ చేయండి", subtitle: "రియల్ టైమ్ లాజిస్టిక్స్.", search: "ID ద్వారా శోధించండి...", results: "ఫలితాలు", all: "అన్నీ", act: "యాక్టివ్", com: "పూర్తయింది" },
    mr: { title: "अद्यतने ट्रॅक करा", subtitle: "रिअल-टाइम लॉजिस्टिक्स.", search: "आयडीने शोधा...", results: "लॉजिस्टिक चेन आढळले", all: "सर्व", act: "सक्रिय", com: "पूर्ण" },
    bn: { title: "পরিকাঠামো আপডেট ট্র্যাক করুন", subtitle: "রিয়েল-টাইম লজিস্টিকস।", search: "আইডি দিয়ে অনুসন্ধান করুন...", results: "ফলাফল", all: "সমস্ত", act: "সক্রিয়", com: "সম্পন্ন" },
    ur: { title: "انفراسٹرکچر اپڈیٹس ٹریک کریں", subtitle: "ریئل ٹائم لاجسٹکس۔", search: "آئی ڈی سے تلاش کریں...", results: "نتائج", all: "تمام", act: "فعال", com: "مکمل" }
};

const TrackReports = () => {
    const { lang } = useLanguage();
    const t = translations[lang] || translations.en;

    const { complaints } = useComplaints();

    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');

    const filteredReports = complaints.filter(report => {
        const matchesSearch = report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(report.id).includes(searchTerm);
        if (filter === 'All') return matchesSearch;
        if (filter === 'Active') return matchesSearch && report.status !== 'Fixed';
        if (filter === 'Completed') return matchesSearch && report.status === 'Fixed';
        return matchesSearch;
    });

    return (
        <div className="flex-1 p-4 sm:p-6 max-w-5xl mx-auto w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-6 border-b border-slate-800 pb-8 mt-2">
                <div className="max-w-xl">
                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase mb-2 flex items-center gap-3">
                        <svg className="w-8 h-8 text-brand-500 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        {t.title}
                    </h1>
                    <p className="text-slate-400 font-medium text-sm tracking-wide bg-slate-900 inline-block px-3 py-1.5 rounded border border-slate-800 shadow-inner">{t.subtitle}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                        <input
                            type="text"
                            placeholder={t.search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 pl-10 focus:ring-2 focus:ring-brand-500 outline-none text-xs font-bold transition shadow-inner placeholder-slate-600 tracking-wide uppercase"
                        />
                        <svg className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-xs font-black uppercase tracking-widest transition shadow-sm w-full sm:w-auto cursor-pointer"
                    >
                        <option value="All">{t.all}</option>
                        <option value="Active">{t.act}</option>
                        <option value="Completed">{t.com}</option>
                    </select>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-6 text-slate-400 font-bold px-1 uppercase tracking-widest text-[10px] sm:text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping"></span>
                {filteredReports.length} {t.results}
            </div>

            <div className="space-y-6 sm:space-y-8">
                {filteredReports.map(report => (
                    <div key={report.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-8 flex flex-col md:flex-row gap-6 sm:gap-10 shadow-2xl relative overflow-hidden group hover:border-slate-700 transition duration-300">

                        {/* Background decorative elements */}
                        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-slate-800/20 to-transparent pointer-events-none"></div>

                        {/* Identifier Block */}
                        <div className="md:w-1/3 flex flex-col justify-between shrink-0 relative z-10 border-b md:border-b-0 md:border-r border-slate-800 md:pr-8 pb-6 md:pb-0">
                            <div>
                                <span className="text-white font-mono tracking-widest font-black text-xs sm:text-sm block bg-slate-950 px-3 py-2 rounded-lg border border-slate-800/60 shadow-inner w-max">
                                    SS-{String(report.id).padStart(4, '0')}
                                </span>
                                <h3 className="text-lg sm:text-xl font-black mt-4 text-white leading-tight capitalize pb-2">{report.area}</h3>
                                <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed my-3 line-clamp-3">{report.description}</p>
                                <span className={`px-2.5 py-1.5 rounded-md text-[10px] sm:text-xs font-black uppercase tracking-widest border w-max block mt-4 shadow-sm ${report.severity === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                        report.severity === 'Medium' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                                            'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                                    }`}>
                                    <span className="opacity-50 mr-1">Triage:</span> {report.severity}
                                </span>
                            </div>
                        </div>

                        {/* Amazon/Zomato Style Logistics Timeline */}
                        <div className="flex-1 relative z-10 pt-2">
                            <div className="flex items-center justify-between mb-8 sm:mb-10 block sm:hidden">
                                <span className="text-[10px] uppercase tracking-widest font-black text-brand-500">Logistics Timeline</span>
                                <span className="text-[10px] uppercase font-bold text-slate-500">EST: {report.est}</span>
                            </div>

                            <div className="hidden sm:flex items-center justify-between mb-8 pb-3 border-b border-slate-800/60">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <span className="text-xs uppercase tracking-widest font-black text-slate-400">Time to Resolution: <span className="text-brand-400">{report.est}</span></span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{report.date}</span>
                            </div>

                            <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8 before:absolute before:inset-0 before:ml-2.5 sm:before:ml-3 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-brand-500 before:via-brand-500/50 before:to-slate-800">

                                {/* Step 1 */}
                                <div className="relative flex items-start gap-4 sm:gap-6 group">
                                    <div className={`absolute -left-[30px] sm:-left-[39px] h-5 w-5 sm:h-6 sm:w-6 rounded-full border-4 flex items-center justify-center bg-slate-950 transition-colors shadow-[0_0_10px_rgba(0,0,0,0.5)] ${report.statusStep >= 1 ? 'border-brand-500 text-brand-500' : 'border-slate-800'}`}>
                                        {report.statusStep > 1 && <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-brand-500 rounded-full"></div>}
                                    </div>
                                    <div>
                                        <h4 className={`text-xs sm:text-sm font-black uppercase tracking-widest mb-1 ${report.statusStep >= 1 ? 'text-white' : 'text-slate-500'}`}>Report Authenticated</h4>
                                        <p className={`text-[10px] sm:text-xs font-medium uppercase tracking-widest leading-relaxed ${report.statusStep >= 1 ? 'text-slate-400' : 'text-slate-600'}`}>GPS Hash Verified & Logged in Central System</p>
                                    </div>
                                </div>

                                {/* Step 2 & 3 Combined Block */}
                                <div className="relative flex items-start gap-4 sm:gap-6 group">
                                    <div className={`absolute -left-[30px] sm:-left-[39px] h-5 w-5 sm:h-6 sm:w-6 rounded-full border-4 flex items-center justify-center bg-slate-950 transition-colors shadow-[0_0_10px_rgba(0,0,0,0.5)] ${report.statusStep >= 3 ? 'border-blue-500 text-blue-500' : 'border-slate-800'}`}>
                                        {report.statusStep > 3 && <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-blue-500 rounded-full"></div>}
                                    </div>
                                    <div>
                                        <h4 className={`text-xs sm:text-sm font-black uppercase tracking-widest mb-1 ${report.statusStep >= 3 ? 'text-white' : 'text-slate-500'}`}>Contractor Dispatched</h4>
                                        <p className={`text-[10px] sm:text-xs font-medium leading-relaxed max-w-sm ${report.statusStep >= 3 ? 'text-slate-400' : 'text-slate-600'}`}>
                                            <span className="uppercase tracking-widest block mb-1">Nodal Officer Assignment:</span>
                                            <span className={`inline-block px-2.5 py-1.5 rounded bg-slate-950 border ${report.statusStep >= 3 ? 'border-blue-500/30 text-blue-400' : 'border-slate-800'}`}>
                                                {report.assigned}
                                            </span>
                                        </p>
                                        {report.statusStep === 3 && (
                                            <div className="mt-3 flex items-center gap-2">
                                                <svg className="w-3 h-3 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Manpower En Route to Target</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Step 4 */}
                                <div className="relative flex items-start gap-4 sm:gap-6 group">
                                    <div className={`absolute -left-[30px] sm:-left-[39px] h-5 w-5 sm:h-6 sm:w-6 rounded-full border-4 flex items-center justify-center bg-slate-950 transition-colors shadow-[0_0_10px_rgba(0,0,0,0.5)] ${report.statusStep >= 5 ? 'border-brand-500 text-brand-500' : 'border-slate-800'}`}>
                                        {report.statusStep >= 5 && <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                                    </div>
                                    <div>
                                        <h4 className={`text-xs sm:text-sm font-black uppercase tracking-widest mb-1 ${report.statusStep >= 5 ? 'text-brand-400 shadow-sm' : 'text-slate-500'}`}>Execution Confirmed</h4>
                                        <p className={`text-[10px] sm:text-xs font-medium uppercase tracking-widest leading-relaxed ${report.statusStep >= 5 ? 'text-slate-400' : 'text-slate-600'}`}>Quality Check Passed. Issue resolved.</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                ))}

                {filteredReports.length === 0 && (
                    <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800/50">
                        <svg className="w-12 h-12 text-slate-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No logistical timelines located for this parameter.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackReports;
