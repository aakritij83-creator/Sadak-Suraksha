import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useComplaints } from '../context/ComplaintContext';

const translations = {
    en: { title: "Report a Pothole", subtitle: "Help us build a safer India by reporting broken roads directly to authorities.", uploadPhoto: "Upload Photo / Take Photo", tapCamera: "Tap to Open Camera / Gallery", location: "Live Location Analysis (High Precision)", detectLocation: "📍 Tap to Detect Current Location", allowLocation: "Calculating precise location...", description: "Additional Description", placeholderDesc: "E.g., Near the main crossroad towards NH-48", name: "Complainer's Full Name", contact: "Contact Number", submit: "Submit Official Report", submitting: "Verifying with AI & Submitting...", success: "Report Registered Successfully!", successMsg: "Your complaint is now instantly visible across the public tracker and Command Central." },
    hi: { title: "गड्ढे की रिपोर्ट करें", subtitle: "टूटी सड़कों की रिपोर्ट करके सुरक्षित भारत बनाने में मदद करें।", uploadPhoto: "फोटो अपलोड करें / फोटो लें", tapCamera: "कैमरा / गैलरी खोलने के लिए टैप करें", location: "लाइव स्थान विश्लेषण (उच्च परिशुद्धता)", detectLocation: "📍 वर्तमान स्थान का पता लगाने के लिए टैप करें", allowLocation: "सटीक स्थान की गणना की जा रही है...", description: "अतिरिक्त विवरण", placeholderDesc: "उदा. NH-48 की ओर मुख्य चौराहे के पास", name: "शिकायतकर्ता का पूरा नाम", contact: "संपर्क नंबर", submit: "आधिकारिक रिपोर्ट दर्ज करें", submitting: "एआई के साथ सत्यापन और जमा किया जा रहा है...", success: "रिपोर्ट सफलतापूर्वक पंजीकृत!", successMsg: "आपकी शिकायत ट्रैकर पर लाइव है।" },
    ta: { title: "குழியை புகாரளிக்கவும்", subtitle: "உடைந்த சாலைகளைப் புகாரளிப்பதன் மூலம் பாதுகாப்பான இந்தியாவை உருவாக்க உதவுங்கள்.", uploadPhoto: "புகைப்படம் பதிவேற்றவும் / எடுக்கவும்", tapCamera: "கேமரா திறக்க தட்டவும்", location: "ஐபிஎஸ் மூலம் இருப்பிடம் (தேவை)", detectLocation: "📍 தற்போதைய இருப்பிடத்தைக் கண்டறிய தட்டவும்", allowLocation: "இருப்பிடத்தை அனுமதிக்கிறது...", description: "கூடுதல் விளக்கம்", placeholderDesc: "உ-ம். பிரதான குறுக்கு வழியில்.", name: "புகார்தாரரின் முழு பெயர்", contact: "தொடர்பு எண்", submit: "அறிக்கையை சமர்ப்பிக்கவும்", submitting: "சரிபார்த்து சமர்ப்பிக்கிறது...", success: "வெற்றி!", successMsg: "மேலதிக நடவடிக்கைக்கு அனுப்பப்பட்டது." },
    te: { title: "గుంతను నివేదించండి", subtitle: "విరిగిన రోడ్లను నివేదించి సురక్షిత భారతదేశాన్ని నిర్మించడంలో సహాయపడండి.", uploadPhoto: "ఫోటో అప్‌లోడ్ చేయండి / తీయండి", tapCamera: "కెమెరా తెరవడానికి నొక్కండి", location: "స్థానం (అవసరం)", detectLocation: "📍 ప్రస్తుత స్థానాన్ని గుర్తించడానికి నొక్కండి", allowLocation: "స్థానాన్ని అనుమతిస్తోంది...", description: "అదనపు వివరణ", placeholderDesc: "ఉదా. ప్రధాన రహదారి వద్ద.", name: "ఫిర్యాదుదారు పేరు", contact: "సంప్రదింపు పరిచయ సంఖ్య", submit: "సమర్పించండి", submitting: "ధృవీకరిస్తోంది & సమర్పిస్తోంది...", success: "విజయం!", successMsg: "మీ ఫిర్యాదు నమోదు చేయబడింది." },
    mr: { title: "खड्ड्याची तक्रार करा", subtitle: "तुटलेल्या रस्त्यांची तक्रार करून सुरक्षित भारत घडवण्यास मदत करा.", uploadPhoto: "फोटो अपलोड करा / घ्या", tapCamera: "कॅमेरा उघडण्यासाठी टॅप करा", location: "स्थान (आवश्यक)", detectLocation: "📍 वर्तमान स्थान शोधण्यासाठी टॅप करा", allowLocation: "स्थान मिळवत आहे...", description: "अतिरिक्त वर्णन", placeholderDesc: "उदा. मुख्य चौकाजवळ.", name: "तक्रारदाराचे नाव", contact: "संपर्क क्रमांक", submit: "अहवाल सबमिट करा", submitting: "पडताळणी आणि सबमिट करत आहे...", success: "यश!", successMsg: "तुमची नोंदणीकृत झाली आहे." },
    bn: { title: "গর্তের অভিযোগ করুন", subtitle: "ভাঙা রাস্তার অভিযোগ করে নিরাপদ ভারত গড়তে সাহায্য করুন।", uploadPhoto: "ছবি আপলোড করুন / তুলুন", tapCamera: "ক্যামেরা খুলতে ট্যাপ করুন", location: "জিপিএস অবস্থান (প্রয়োজনীয়)", detectLocation: "📍 বর্তমান অবস্থান সনাক্ত করতে ট্যাপ করুন", allowLocation: "অবস্থান নেওয়া হচ্ছে...", description: "অতিরিক্ত বিবরণ", placeholderDesc: "উদাঃ প্রধান রাস্তার কাছে।", name: "অভিযোগকারীর নাম", contact: "যোগাযোগ নম্বর", submit: "জমা দিন", submitting: "যাচাই এবং জমা দেওয়া হচ্ছে...", success: "সাফল্য!", successMsg: "আপনার অভিযোগ নিবন্ধিত হয়েছে।" },
    ur: { title: "گڑھے کی رپورٹ کریں", subtitle: "ٹوٹی ہوئی سڑکوں کی رپورٹ کر کے محفوظ ہندوستان بنانے میں مدد کریں۔", uploadPhoto: "تصویر اپ لوڈ کریں / تصویر لیں", tapCamera: "کیمرہ کھولنے کے لیے تھپتھپائیں", location: "جی پی ایس (لازمی)", detectLocation: "📍 موجودہ مقام کے لیے تھپتھپائیں", allowLocation: "مقام کی اجازت دی جا رہی ہے...", description: "اضافی تفصیل", placeholderDesc: "مثلاً مین چوراہے کے قریب۔", name: "شکایت کنندہ کا نام", contact: "رابطہ نمبر", submit: "جمع کروائیں", submitting: "جمع کیا جا رہا ہے...", success: "کامیابی!", successMsg: "آپ کی شکایت درج کر لی گئی ہے۔" }
};

const Toast = ({ message, title, show, onClose }) => {
    if (!show) return null;
    return (
        <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-[100] animate-bounce-short">
            <div className="bg-slate-900 border-l-4 border-brand-500 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center gap-4 w-auto sm:w-96 ring-1 ring-white/10">
                <div className="bg-brand-500/20 p-2 rounded-full shrink-0">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                    <h4 className="font-black text-sm tracking-wide text-brand-400 uppercase">{title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{message}</p>
                </div>
            </div>
        </div>
    );
};

const ReportPothole = () => {
    const { lang } = useLanguage();
    const t = translations[lang] || translations.en;

    const { addComplaint } = useComplaints();

    const [status, setStatus] = useState('idle');
    const [showToast, setShowToast] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const [location, setLocation] = useState(null);
    const [locating, setLocating] = useState(false);

    const fileInputRef = useRef(null);
    const nameRef = useRef(null);
    const contactRef = useRef(null);
    const descRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const captureLocation = () => {
        setLocating(true);
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            setLocating(false);
            return;
        }

        const handleSuccess = (position) => {
            setLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude
            });
            setLocating(false);
        };

        const handleError = (error) => {
            alert("Location request failed. Please enable location permissions.");
            setLocating(false);
        };

        navigator.geolocation.getCurrentPosition(handleSuccess, (err) => {
            navigator.geolocation.getCurrentPosition(handleSuccess, handleError, { enableHighAccuracy: false, timeout: 15000, maximumAge: 0 });
        }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!imagePreview) {
            alert("Please capture or upload a photo of the pothole first.");
            return;
        }
        if (!location) {
            alert("Please capture your location so we can log it accurately.");
            return;
        }

        setStatus('submitting');
        setTimeout(() => {
            // Unify with global context
            addComplaint({
                severity: 'High',
                description: descRef.current?.value || 'No description provided.',
                reporter: nameRef.current?.value || 'Anonymous Citizen',
                contact: contactRef.current?.value || 'Not provided',
                latitude: location.lat,
                longitude: location.lng,
                imageUrl: imagePreview // Safe base64 rendering
            });

            setStatus('idle');
            setShowToast(true);
            setTimeout(() => setShowToast(false), 8000);
            e.target.reset();
            setImagePreview(null);
            setLocation(null);
        }, 2000);
    };

    return (
        <div className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 relative">
            <Toast
                show={showToast}
                title={t.success}
                message={t.successMsg}
                onClose={() => setShowToast(false)}
            />

            <div className="bg-slate-900 rounded-2xl shadow-2xl border-t-4 border border-t-brand-500 border-slate-800 p-6 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-screen filter blur-[100px] opacity-10 pointer-events-none"></div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 border-b border-slate-800 pb-6 relative z-20 gap-4">
                    <div>
                        <p className="text-brand-500 font-bold tracking-widest text-xs mb-1 uppercase">Civic Action Portal</p>
                        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">{t.title}</h1>
                        <p className="text-slate-400 mt-2 text-sm md:text-base max-w-lg">{t.subtitle}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 relative z-10 w-full">
                    {/* Identity Block */}
                    <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-5 shadow-inner">
                        <div>
                            <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">{t.name}</label>
                            <input ref={nameRef} type="text" required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-sm font-medium transition" placeholder="Full legal name" />
                        </div>
                        <div>
                            <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">{t.contact}</label>
                            <input ref={contactRef} type="tel" pattern="[0-9]{10}" required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-sm font-medium transition" placeholder="10-digit mobile number" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">{t.uploadPhoto}</label>
                        {imagePreview ? (
                            <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-950/50">
                                <img src={imagePreview} alt="Preview" className="w-full h-48 sm:h-72 object-cover" />
                                <button
                                    type="button"
                                    onClick={() => setImagePreview(null)}
                                    className="absolute top-3 right-3 bg-red-500 text-white p-2.5 rounded-full hover:bg-red-600 transition shadow-lg"
                                >
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>
                        ) : (
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="mt-1 flex justify-center px-4 sm:px-6 pt-6 pb-8 border-2 border-slate-700 bg-slate-950/50 border-dashed rounded-2xl cursor-pointer hover:border-brand-500 hover:bg-slate-900 transition duration-300 group"
                            >
                                <div className="space-y-1 text-center">
                                    <svg className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-slate-500 group-hover:text-brand-400 transition" stroke="currentColor" fill="none" viewBox="0 0 48 48"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    <div className="flex text-xs sm:text-sm justify-center mt-3 text-brand-500 font-bold uppercase tracking-wide">
                                        <span>{t.tapCamera}</span>
                                    </div>
                                    <p className="text-[10px] sm:text-xs text-slate-500 mt-2 font-medium">JPEG, PNG up to 10MB</p>
                                </div>
                            </div>
                        )}
                        <input
                            ref={fileInputRef}
                            id="file-upload"
                            type="file"
                            accept="image/*"
                            capture="environment"
                            className="sr-only"
                            onChange={handleImageChange}
                        />
                    </div>

                    <div>
                        <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">{t.location}</label>
                        <div className="flex flex-col sm:flex-row gap-4 mb-2 items-start sm:items-center">
                            <button
                                type="button"
                                onClick={captureLocation}
                                disabled={locating}
                                className="bg-brand-600 border border-brand-500 hover:bg-brand-500 text-white px-5 py-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 w-full sm:w-auto uppercase tracking-wide shrink-0"
                            >
                                {locating ? t.allowLocation : t.detectLocation}
                            </button>
                            {location && (
                                <div className="w-full bg-slate-950 border border-slate-700 text-slate-300 px-4 py-3.5 rounded-xl flex items-center justify-between">
                                    <span className="text-xs sm:text-sm font-mono tracking-widest font-semibold flex-1 truncate">LAT: <span className="text-white">{location.lat.toFixed(6)}</span> | LNG: <span className="text-white">{location.lng.toFixed(6)}</span></span>
                                    <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse shrink-0"></span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">{t.description}</label>
                        <textarea ref={descRef} rows={3} className="w-full px-4 py-4 bg-slate-950 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition placeholder-slate-600 resize-none text-sm font-medium shadow-inner" placeholder={t.placeholderDesc} />
                    </div>

                    <div className="pt-4 border-t border-slate-800">
                        <button type="submit" disabled={status === 'submitting'} className="w-full flex justify-center py-4 px-4 rounded-xl shadow-xl shadow-brand-500/20 text-sm sm:text-base font-black text-white bg-brand-600 hover:bg-brand-500 focus:outline-none transition disabled:opacity-70 transform hover:-translate-y-0.5 uppercase tracking-widest border border-brand-500">
                            {status === 'submitting' ? t.submitting : t.submit}
                        </button>
                        <p className="text-center text-xs text-slate-500 mt-4 font-medium uppercase tracking-widest">Reports immediately propagate to global tracking APIs.</p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ReportPothole;
