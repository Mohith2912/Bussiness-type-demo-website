import Link from "next/link";
import { Lock, ArrowRight, Check, Zap } from "lucide-react";

export default function SubscriptionRequired() {
    return (
        <main className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden font-outfit">
            {/* Background Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full" />

            <div className="relative z-10 max-w-2xl w-full text-center">
                <div className="w-20 h-20 bg-indigo-600/10 border border-indigo-500/30 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500/20">
                    <Lock className="w-8 h-8 text-indigo-400" />
                </div>

                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
                    Access Reserved
                </h1>

                <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-lg mx-auto font-sans">
                    B-S is a premium enterprise platform. To access the dashboard and industrial tools, an active subscription is required.
                </p>

                <div className="grid grid-cols-1 gap-6 mb-12">
                    <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl relative group overflow-hidden">
                        <div className="flex items-center justify-between mb-4">
                            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-widest">Recommended</span>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-black text-white">₹2,999</span>
                                <span className="text-slate-500 text-xs font-bold font-sans">/mo</span>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-left">Industrial Manager</h3>
                        <ul className="space-y-3 mb-8 text-left text-slate-400 font-sans text-sm">
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-indigo-500" />
                                Real-time Trip Intelligence
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-indigo-500" />
                                Fleet & Resource Management
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-indigo-500" />
                                Financial Reporting
                            </li>
                        </ul>
                        <Link href="/" className="flex items-center justify-center gap-2 w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black transition-all shadow-lg shadow-indigo-600/30">
                            Upgrade Now <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <Link href="/" className="text-slate-500 hover:text-white transition-colors text-sm font-bold font-sans">
                        Back to Landing Page
                    </Link>
                    <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] font-black">
                        Powered by B-S AI Secure
                    </p>
                </div>
            </div>
        </main>
    );
}
