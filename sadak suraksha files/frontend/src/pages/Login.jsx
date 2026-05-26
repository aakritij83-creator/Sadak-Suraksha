import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const translations = {
    en: { welcome: "Authority Login", create: "Authority Registration", email: "Official Email", pass: "Password", user: "Department ID", signin: "Sign In securely", signup: "Request Access", noAcc: "Need system access? Request account", hasAcc: "Authorized personnel login", notifyLogin: "Authentication Verified! Redirecting to System...", notifySignup: "Access Request Sent to Central Authority. You will be notified.", successTitle: "Security Framework" },
    hi: { welcome: "अधिकारी लॉगिन", create: "अधिकारी पंजीकरण", email: "आधिकारिक ईमेल", pass: "पासवर्ड", user: "विभाग आईडी", signin: "सुरक्षित साइन इन करें", signup: "एक्सेस का अनुरोध करें", noAcc: "सिस्टम एक्सेस चाहिए? अनुरोध करें", hasAcc: "अधिकृत कार्मिक लॉगिन", notifyLogin: "सत्यापित! सिस्टम पर अनुप्रेषित किया जा रहा है...", notifySignup: "केंद्रीय प्राधिकरण को एक्सेस अनुरोध भेजा गया।", successTitle: "सुरक्षा ढांचा" },
    ta: { welcome: "அதிகாரபூர்வ உள்நுழைவு", create: "அதிகாரபூர்வ பதிவு", email: "மின்னஞ்சல்", pass: "கடவுச்சொல்", user: "துறை ஐடி", signin: "உள்நுழை", signup: "அணுகலைக் கோரு", noAcc: "கணக்கு தேவை? கோரிக்கை", hasAcc: "அங்கீகரிக்கப்பட்டவர் உள்நுழைவு", notifyLogin: "அங்கீகரிக்கப்பட்டது! வழிசெலுத்துகிறது...", notifySignup: "கோரிக்கை அனுப்பப்பட்டது.", successTitle: "பாதுகாப்பு" },
    te: { welcome: "అధికార లాగిన్", create: "అధికారిక నమోదు", email: "మెయిల్", pass: "పాస్వర్డ్", user: "విభాగం ID", signin: "సైన్ ఇన్ చేయండి", signup: "ప్రాప్యతను అభ్యర్థించండి", noAcc: "ఖాతా లేదా? అభ్యర్థించండి", hasAcc: "అధీకృత లాగిన్", notifyLogin: "ధృవీకరించబడింది! దారిమళ్లిస్తోంది...", notifySignup: "అభ్యర్థన పంపబడింది.", successTitle: "భద్రత" },
    mr: { welcome: "प्राधिकरण लॉगिन", create: "नोंदणी", email: "ईमेल", pass: "पासवर्ड", user: "विभाग आयडी", signin: "साइन इन करा", signup: "प्रवेशाची विनंती करा", noAcc: "प्रवेश आवश्यक आहे?", hasAcc: "अधिकृत लॉगिन", notifyLogin: "सत्यापित! पुनर्निर्देशित करत आहे...", notifySignup: "विनंती पाठविली.", successTitle: "सुरक्षा" },
    bn: { welcome: "কর্তৃপক্ষ লগইন", create: "নিবন্ধন", email: "ইমেইল", pass: "পাসওয়ার্ড", user: "আইডি", signin: "লগইন করুন", signup: "অনুরোধ করুন", noAcc: "প্রবেশাধিকার প্রয়োজন?", hasAcc: "অনুমোদিত লগইন", notifyLogin: "যাচাই করা হয়েছে! রিডাইরেক্ট করা হচ্ছে...", notifySignup: "অনুরোধ পাঠানো হয়েছে।", successTitle: "নিরাপত্তা" },
    ur: { welcome: "حکام لاگ ان", create: "رجسٹریشن", email: "ای میل", pass: "پاس ورڈ", user: "محکمہ آئی ڈی", signin: "سائن ان کریں", signup: "رسائی کی درخواست کریں", noAcc: "رسائی درکار ہے؟", hasAcc: "مجاز لاگ ان", notifyLogin: "تصدیق شدہ! ری ڈائریکٹ کیا جا رہا ہے...", notifySignup: "درخواست بھیجی گئی۔", successTitle: "سیکیورٹی" }
};

const Toast = ({ message, title, show, onClose }) => {
    if (!show) return null;
    return (
        <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-[100] animate-bounce-short">
            <div className="bg-slate-900 border-l-4 border-orange-500 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center gap-4 w-auto sm:w-96 ring-1 ring-white/10">
                <div className="bg-orange-500/20 p-2 rounded-full shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <div>
                    <h4 className="font-black text-sm tracking-wide text-orange-400 uppercase">{title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{message}</p>
                </div>
            </div>
        </div>
    );
};

const Login = () => {
    const { lang } = useLanguage();
    const t = translations[lang] || translations.en;
    const navigate = useNavigate();
    const { login } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setToastMsg(isLogin ? t.notifyLogin : t.notifySignup);
        setShowToast(true);

        setTimeout(() => {
            if (!isLogin) {
                setShowToast(false);
                setIsLogin(true); // switch to login after successful simulated signup
            } else {
                login();
                navigate('/admin');
            }
        }, 1500);
    };

    return (
        <div className="flex-1 flex items-center justify-center p-4 sm:p-6 bg-slate-950 relative overflow-hidden">
            <div className="absolute top-1/4 -right-20 w-72 h-72 bg-brand-600 rounded-full mix-blend-screen filter blur-[128px] opacity-20 pointer-events-none"></div>

            <Toast
                show={showToast}
                title={t.successTitle}
                message={toastMsg}
                onClose={() => setShowToast(false)}
            />

            <div className="bg-slate-900/90 rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-10 border-t-4 border border-t-brand-500 border-slate-800 backdrop-blur-xl relative z-10 w-full">
                <h2 className="text-2xl sm:text-3xl font-black text-center text-white mb-6 sm:mb-8 tracking-tight uppercase">
                    {isLogin ? t.welcome : t.create}
                </h2>

                <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div>
                            <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-1.5 uppercase tracking-wide">{t.user}</label>
                            <input type="text" required className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition placeholder-slate-700 font-medium text-sm" placeholder="Dept-1234" />
                        </div>
                    )}

                    <div>
                        <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-1.5 uppercase tracking-wide">{t.email}</label>
                        <input type="email" required className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition placeholder-slate-700 text-sm font-medium" placeholder="official@gov.in" />
                    </div>

                    <div>
                        <label className="block text-xs sm:text-sm font-bold text-slate-400 mb-1.5 uppercase tracking-wide">{t.pass}</label>
                        <div className="relative">
                            <input
                                required
                                type={showPassword ? "text" : "password"}
                                className="w-full pl-4 pr-12 py-3 bg-slate-950 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition placeholder-slate-700 text-sm font-medium"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition focus:outline-none"
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                                )}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="w-full mt-4 bg-brand-600 hover:bg-brand-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-500/25 transition duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base border border-brand-500 uppercase tracking-widest">
                        {isLogin ? t.signin : t.signup}
                    </button>
                </form>

                <div className="mt-6 sm:mt-10 pt-6 border-t border-slate-800 text-center">
                    <button
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-slate-400 hover:text-white text-xs sm:text-sm font-semibold transition uppercase tracking-wide"
                    >
                        {isLogin ? t.noAcc : t.hasAcc}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
