import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useComplaints } from '../context/ComplaintContext';

const translations = {
    en: { title: "Command Central Dashboard", sub: "Operational execution view. Only authenticated administrative bodies hold clearance.", all: "All Logs", pending: "Pending Assignment", progress: "Active Construction", fixed: "Verified Repairs", id: "Log ID", desc: "Structure Analysis", ext: "Explore Logs", view: "Access Context", updatedto: "Status synchronized across central networks: log reassigned to", notify: "Authority Override Confirmed" },
    hi: { title: "कमांड सेंट्रल डैशबोर्ड", sub: "परिचालन दृश्य। केवल प्रमाणित अधिकारी।", all: "सभी लॉग", pending: "लंबित असाइनमेंट", progress: "सक्रिय कार्य", fixed: "सत्यापित मरम्मत", id: "लॉग आईडी", desc: "विश्लेषण", ext: "एक्सप्लोर", view: "संदर्भ", updatedto: "स्थिति सिंक्रनाइज़ की गई: असाइन किया गया", notify: "प्राधिकरण द्वारा पुष्टि" },
    ta: { title: "கட்டளை மையம்", sub: "செயல்பாட்டுக் காட்சி.", all: "அனைத்து", pending: "நிலுவையில்", progress: "செயலில்", fixed: "சரியானது", id: "ஐடி", desc: "பகுப்பாய்வு", ext: "ஆராய்", view: "காண்க", updatedto: "அமைப்புகள் புதுப்பிக்கப்பட்டன", notify: "நடைமுறை உறுதிப்படுத்தப்பட்டது" },
    te: { title: "కమాండ్ సెంట్రల్", sub: "ఆపరేషనల్ వీక్షణ. కేవలం అధీకృతులు.", all: "అన్నీ", pending: "పెండింగ్", progress: "చురుకుగా ఉంది", fixed: "పరిష్కరించబడింది", id: "ID", desc: "విశ్లేషణ", ext: "అన్వేషించు", view: "వీక్షించండి", updatedto: "స్థితి సమకాలీకరించబడింది", notify: "ధృవీకరించబడింది" },
    mr: { title: "कमांड सेंट्रल", sub: "ऑपरेशनल दृश्य. केवळ अधिकृत.", all: "सर्व", pending: "प्रलंबित", progress: "सक्रिय", fixed: "निराकरण", id: "आयडी", desc: "विश्लेषण", ext: "शोधा", view: "पहा", updatedto: "स्थिती समक्रमित केली", notify: "पुष्टी केली" },
    bn: { title: "কমান্ড সেন্ট্রাল", sub: "অপারেশনাল ভিউ।", all: "সমস্ত", pending: "অপেক্ষমান", progress: "চলছে", fixed: "স্থির", id: "আইডি", desc: "বিশ্লেষণ", ext: "অনুসন্ধান", view: "দেখুন", updatedto: "অবস্থা আপডেট হয়েছে", notify: "নিশ্চিত" },
    ur: { title: "کمانڈ سینٹرل", sub: "آپریشنل ویو۔ صرف مجاز۔", all: "تمام", pending: "زیر التواء", progress: "جاری ہے", fixed: "طے شدہ", id: "آئی ڈی", desc: "تجزیہ", ext: "تلاش کریں", view: "دیکھیں", updatedto: "اپ ڈیٹ ہو گیا", notify: "تصدیق شدہ" }
};

const Toast = ({ message, title, show, onClose }) => {
    if (!show) return null;
    return (
        <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-[120] animate-bounce-short">
            <div className="bg-slate-900 border-l-4 border-orange-500 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center gap-4 w-auto sm:w-96 ring-1 ring-white/10">
                <div className="bg-orange-500/20 p-2 rounded-full shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <div>
                    <h4 className="font-black text-sm tracking-wide text-orange-400 uppercase">{title}</h4>
                    <p className="text-xs text-slate-300 mt-1 font-medium leading-tight">{message}</p>
                </div>
                <button onClick={onClose} className="ml-auto text-slate-500 hover:text-white transition p-1 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    const { lang } = useLanguage();
    const t = translations[lang] || translations.en;

    const { complaints, updateStatus } = useComplaints();

    const [filter, setFilter] = useState('All');
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState("");
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [showImageResult, setShowImageResult] = useState(false);

    // Reset Image View upon swapping active logs
    useEffect(() => {
        setShowImageResult(false);
    }, [selectedComplaint]);

    const handleStatusChange = (id, newStatus) => {
        updateStatus(id, newStatus);
        setToastMsg(`${t.updatedto} "${newStatus}". Dispatch algorithms executing.`);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 5000);
        if (selectedComplaint && selectedComplaint.id === id) {
            setSelectedComplaint(prev => ({ ...prev, status: newStatus }));
        }
    };

    const filteredComplaints = filter === 'All' ? complaints : complaints.filter(c => c.status === filter);

    return (
        <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full relative">
            <Toast
                show={showToast}
                title={t.notify}
                message={toastMsg}
                onClose={() => setShowToast(false)}
            />

            {/* Extreme Deep Modal */}
            {selectedComplaint && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md" onClick={() => setSelectedComplaint(null)}>
                    <div className="bg-slate-900 rounded-3xl w-full max-w-3xl border border-slate-700 shadow-[0_0_100px_rgba(30,41,59,0.5)] transform scale-100 transition-transform overflow-hidden flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
                        <div className="p-5 sm:p-7 bg-slate-950/50 border-b border-slate-800 flex justify-between items-center relative shrink-0">
                            <div className="absolute top-0 right-0 w-64 h-full bg-brand-500 rounded-bl-full mix-blend-screen opacity-10 pointer-events-none"></div>
                            <div>
                                <p className="text-brand-500 font-bold text-[10px] sm:text-xs uppercase tracking-widest block mb-1">Restricted Access Module</p>
                                <h2 className="text-xl sm:text-3xl font-black text-white font-mono tracking-tight shadow-sm">SS-{String(selectedComplaint.id).padStart(4, '0')}</h2>
                            </div>
                            <button onClick={() => setSelectedComplaint(null)} className="text-slate-500 hover:text-white bg-slate-800 hover:bg-slate-700 p-2 sm:p-3 rounded-full transition relative z-10 box-border border border-slate-700 mx-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 overflow-y-auto w-full custom-scrollbar">
                            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 shadow-inner">
                                <h4 className="text-[10px] sm:text-xs text-slate-500 uppercase font-bold tracking-widest mb-3 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    Reporter Identity
                                </h4>
                                <p className="text-base sm:text-lg font-bold text-white mb-1">{selectedComplaint.reporter}</p>
                                <p className="text-slate-400 font-mono text-xs sm:text-sm tracking-widest">{selectedComplaint.contact}</p>
                            </div>

                            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 shadow-inner">
                                <h4 className="text-[10px] sm:text-xs text-slate-500 uppercase font-bold tracking-widest mb-3 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    Geolocation Target
                                </h4>
                                <p className="text-brand-400 font-mono text-xs sm:text-sm font-bold tracking-widest break-words bg-brand-500/10 p-2 rounded-lg border border-brand-500/20">{selectedComplaint.area || `LAT: ${selectedComplaint.latitude} | LNG: ${selectedComplaint.longitude}`}</p>
                                <p className="text-[10px] sm:text-xs text-slate-500 font-bold mt-2 uppercase">{selectedComplaint.date}</p>
                            </div>

                            <div className="col-span-1 md:col-span-2 space-y-4 shadow-sm border-t border-slate-800 pt-4">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center bg-slate-950 border border-slate-800 p-2 pl-3 rounded-xl gap-3">
                                    <span className={`w-max px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-widest border ${selectedComplaint.severity === 'High' ? 'bg-red-500 text-white border-red-500' :
                                            selectedComplaint.severity === 'Medium' ? 'bg-orange-500/20 text-orange-400 border-orange-500' :
                                                'bg-yellow-500/20 text-yellow-400 border-yellow-500'
                                        }`}>
                                        Priority: {selectedComplaint.severity}
                                    </span>
                                    <select
                                        className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wide outline-none focus:ring-1 focus:ring-brand-500 transition cursor-pointer w-full sm:w-auto"
                                        value={selectedComplaint.status}
                                        onChange={(e) => handleStatusChange(selectedComplaint.id, e.target.value)}
                                    >
                                        <option value="Pending" className="text-slate-400">Force: Pending</option>
                                        <option value="In Progress" className="text-blue-400">Force: Working</option>
                                        <option value="Fixed" className="text-brand-400">Force: Fixed</option>
                                    </select>
                                </div>

                                <h4 className="text-[10px] sm:text-xs text-slate-500 uppercase font-bold tracking-widest ml-1 mb-1">Structural Assessment Parameters</h4>
                                <p className="text-slate-200 text-sm leading-relaxed p-4 bg-slate-950 border border-slate-800 rounded-xl font-medium">{selectedComplaint.description}</p>
                            </div>

                            <div className="col-span-1 md:col-span-2 mt-1">
                                {!showImageResult ? (
                                    <div onClick={() => setShowImageResult(true)} className="w-full h-24 sm:h-32 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-500 hover:text-brand-500 transition hover:bg-slate-900 hover:border-brand-500/50 relative overflow-hidden group cursor-pointer shadow-inner">
                                        <svg className="w-6 h-6 sm:w-8 sm:h-8 mb-2 opacity-50 text-current" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                        <span className="font-bold uppercase tracking-widest text-[10px]">[ Encrypted Imagery Locked. Tap to Decode ]</span>
                                    </div>
                                ) : (
                                    <div className="w-full h-48 sm:h-64 bg-slate-950 border border-brand-500 rounded-2xl relative overflow-hidden shadow-[0_0_15px_rgba(16,185,129,0.15)] group">
                                        {selectedComplaint.imageUrl ? (
                                            <img src={selectedComplaint.imageUrl} alt="Verification" className="w-full h-full object-cover opacity-90 transition duration-500 group-hover:scale-105" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500 font-bold uppercase tracking-widest text-xs">NO MEDIA UPLOADED</div>
                                        )}
                                        <div className="absolute top-3 left-3 bg-brand-500 text-slate-950 text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-sm shadow-md flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-pulse block"></span> Decode Verified
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Base Table Context */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 pb-6 mt-2">
                <div className="flex flex-col gap-1.5">
                    <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight uppercase flex items-center gap-3">
                        <svg className="w-6 h-6 text-brand-500 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                        {t.title}
                    </h1>
                    <p className="text-slate-400 font-medium text-[10px] sm:text-xs tracking-wide bg-slate-900 inline-block px-3 py-1.5 rounded border border-slate-800 max-w-lg mt-1">{t.sub}</p>
                </div>

                <select
                    className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 sm:py-3 shadow-sm outline-none focus:ring-2 focus:ring-brand-500 font-bold tracking-widest uppercase text-[10px] sm:text-xs transition w-full sm:w-auto"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">{t.all}</option>
                    <option value="Pending">{t.pending}</option>
                    <option value="In Progress">{t.progress}</option>
                    <option value="Fixed">{t.fixed}</option>
                </select>
            </div>

            <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden overflow-x-auto w-full relative z-10">
                <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                        <tr className="bg-slate-950 border-b border-slate-800">
                            <th className="p-4 sm:p-5 font-black text-slate-500 tracking-widest text-[10px] uppercase">{t.id}</th>
                            <th className="p-4 sm:p-5 font-black text-slate-500 tracking-widest text-[10px] uppercase w-4/12">{t.desc}</th>
                            <th className="p-4 sm:p-5 font-black text-slate-500 tracking-widest text-[10px] uppercase text-center">Status Matrix</th>
                            <th className="p-4 sm:p-5 font-black text-brand-500 tracking-widest text-[10px] uppercase text-right pr-6 sm:pr-8">{t.ext}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                        {filteredComplaints.map(complaint => (
                            <tr key={complaint.id} className="hover:bg-slate-800/40 transition duration-150 group">
                                <td className="p-4 sm:p-5">
                                    <span className="text-white font-mono tracking-widest font-bold text-[10px] sm:text-xs block bg-slate-950 px-2 py-1.5 rounded border border-slate-800 w-max">SS-{String(complaint.id).padStart(4, '0')}</span>
                                    <span className="text-slate-500 font-bold text-[10px] mt-2 block uppercase">{complaint.date}</span>
                                </td>
                                <td className="p-4 sm:p-5 text-slate-300 w-4/12 truncate max-w-sm">
                                    <p className="text-xs sm:text-sm font-medium leading-relaxed truncate">{complaint.description}</p>
                                </td>
                                <td className="p-4 sm:p-5">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className={`px-2 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest border whitespace-nowrap ${complaint.severity === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                complaint.severity === 'Medium' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                                    'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                            }`}>
                                            Priority {complaint.severity}
                                        </span>
                                        <span className={`px-2 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest border whitespace-nowrap ${complaint.status === 'Fixed' ? 'bg-brand-500 text-white border-brand-500 shadow-md shadow-brand-500/20' :
                                                complaint.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                                                    'bg-slate-800 text-slate-300 border-slate-700'
                                            }`}>
                                            {complaint.status}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4 sm:p-5 text-right pr-6 sm:pr-8">
                                    <button
                                        onClick={() => setSelectedComplaint(complaint)}
                                        className="bg-slate-950 hover:bg-brand-600 border border-slate-700 hover:border-brand-500 text-white rounded-lg px-4 py-2.5 text-[10px] sm:text-xs font-black uppercase tracking-widest transition shadow-sm group-hover:shadow-brand-500/20"
                                    >
                                        {t.view}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredComplaints.length === 0 && (
                            <tr>
                                <td colSpan="4" className="p-8 sm:p-12 text-center text-slate-500 font-bold tracking-widest uppercase text-xs">No administrative logs located within filter range.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
