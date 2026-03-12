import Link from "next/link";
import { ArrowRight, BarChart3, ShieldCheck, Zap, Check } from "lucide-react";

export default function LandingPage() {
    return (
        <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50 overflow-hidden font-outfit">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full" />
            </div>

            {/* Navigation */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full font-sans">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/20 text-white">
                        B
                    </div>
                    <span className="text-2xl font-bold tracking-tighter font-outfit">S</span>
                </div>
                <div className="flex gap-4 items-center">
                    <Link href="/login" className="px-5 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
                        Sign In
                    </Link>
                    <Link href="/register" className="px-5 py-2 text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all shadow-lg shadow-indigo-500/40">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 flex flex-col items-center justify-center pt-24 pb-32 px-4 text-center max-w-5xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-bold mb-8 animate-fade-in">
                    <Zap className="w-4 h-4 text-indigo-400" />
                    <span className="font-outfit">Next-Generation Industrial Intelligence</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500 leading-[1.05] font-outfit">
                    Powering Your Business <br /> with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-indigo-300 to-emerald-300">B-S AI</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mb-14 leading-relaxed font-sans">
                    Universal industrial management platform designed to automate operations, track logistics, and maximize efficiency in real-time.
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <Link href="/register" className="flex items-center justify-center gap-2 px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-xl transition-all transform hover:scale-105 shadow-2xl shadow-indigo-500/40">
                        Start Your Journey <ArrowRight className="w-6 h-6" />
                    </Link>
                    <Link href="/login" className="flex items-center justify-center px-10 py-5 bg-slate-900/80 border border-slate-700 hover:bg-slate-800 text-slate-100 rounded-2xl font-black text-xl transition-all backdrop-blur-md">
                        Existing User
                    </Link>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="relative z-10 py-32 px-6 max-w-7xl mx-auto w-full">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 font-outfit">Subscription Plans</h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto font-sans">
                        Choose the perfect plan for your role and scale. Only Owners and Managers require active subscriptions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                    {/* Manager Plan */}
                    <div className="p-10 rounded-[2.5rem] bg-slate-900/40 border border-slate-800 backdrop-blur-xl hover:border-indigo-500/30 transition-all flex flex-col">
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold mb-2 font-outfit">Manager Plan</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-black text-white">₹2,999</span>
                                <span className="text-slate-500 font-bold">/month</span>
                            </div>
                        </div>
                        <ul className="space-y-4 mb-10 flex-grow text-slate-300 font-sans">
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-emerald-500" /> Full Dashboard Access</li>
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-emerald-500" /> Trip Management</li>
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-emerald-500" /> Real-time Lorry Tracking</li>
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-emerald-500" /> WhatsApp Integrated Alerts</li>
                        </ul>
                        <Link href="/register?plan=manager" className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-center transition-all">
                            Subscribe to Manager
                        </Link>
                    </div>

                    {/* Owner Plan */}
                    <div className="p-10 rounded-[2.5rem] bg-indigo-600/10 border-2 border-indigo-500 backdrop-blur-xl relative flex flex-col scale-105 shadow-2xl shadow-indigo-500/20">
                        <div className="absolute top-0 right-10 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                            Most Powerful
                        </div>
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold mb-2 font-outfit">Owner Pro</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-black text-white">₹5,999</span>
                                <span className="text-slate-500 font-bold">/month</span>
                            </div>
                        </div>
                        <ul className="space-y-4 mb-10 flex-grow text-slate-100 font-sans">
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-indigo-400 font-bold" /> Everything in Manager</li>
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-indigo-400 font-bold" /> Full Financial Analytics</li>
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-indigo-400 font-bold" /> Unlimited User Subscriptions</li>
                            <li className="flex items-center gap-3"><Check className="w-5 h-5 text-indigo-400 font-bold" /> Enterprise-grade Security</li>
                        </ul>
                        <Link href="/register?plan=owner" className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-center transition-all shadow-xl shadow-indigo-500/40">
                            Subscribe to Owner
                        </Link>
                    </div>
                </div>
            </section>

            {/* Feature Cards Section */}
            <section className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto pb-32 w-full">
                <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:border-indigo-500/30 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-6 group-hover:scale-110 transition-transform">
                        <BarChart3 className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 font-outfit">Live Analytics</h3>
                    <p className="text-slate-400 leading-relaxed font-sans">
                        Instant insights into your daily operations, trip tracking, and resource utilization.
                    </p>
                </div>

                <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:border-emerald-500/30 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6 group-hover:scale-110 transition-transform">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 font-outfit">Secure Operations</h3>
                    <p className="text-slate-400 leading-relaxed font-sans">
                        Enterprise-grade security ensuring your business data and user accounts are always protected.
                    </p>
                </div>

                <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:border-blue-500/30 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                        <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 font-outfit">Seamless Efficiency</h3>
                    <p className="text-slate-400 leading-relaxed font-sans">
                        Automate boring tasks and focus on expanding your business with our smooth workflow.
                    </p>
                </div>
            </section>

            <footer className="relative z-10 py-12 border-t border-slate-900 bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center font-bold text-xs text-white">B</div>
                        <span className="font-bold tracking-tighter font-outfit">S BUSINESS SOLUTION</span>
                    </div>
                    <p className="text-slate-500 text-sm font-sans">
                        © 2024 BS Industries. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-slate-400 font-sans">
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
