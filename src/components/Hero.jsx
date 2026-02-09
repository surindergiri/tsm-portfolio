import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Briefcase } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex flex-wrap gap-2 mb-6">
                            {['AI Agents', 'Blockchain Development', 'SaaS'].map((tag, i) => (
                                <span key={i} className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold flex items-center gap-1">
                                    <span className="text-blue-400">*</span> {tag}
                                </span>
                            ))}
                        </div>

                        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                            Elevate Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">Digital Future</span> with <br />
                            <span className="text-primary">TSM</span>
                        </h1>

                        <div className="flex flex-wrap gap-4 mb-8">
                            <button className="px-6 py-3 rounded-full bg-accent text-white font-medium hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-500/30">
                                Instant Support <MousePointer2 size={18} />
                            </button>
                            <button className="px-6 py-3 rounded-full bg-blue-50 text-blue-700 font-medium hover:bg-blue-100 transition-all flex items-center gap-2">
                                Our Services <Briefcase size={18} />
                            </button>
                        </div>

                        <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                            <span className="font-bold text-gray-900">TSM (TheScopeMatters)</span>, your strategic partner in navigating the rapidly evolving digital landscape. We empower businesses and innovators with cutting-edge Web development, Blockchain Solutions, and transformative Artificial Intelligence (AI) software products.
                        </p>
                    </motion.div>

                    {/* Right Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-400 to-cyan-300 aspect-[4/3] flex items-center justify-center">
                            <div className="absolute inset-0 bg-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>

                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-48 h-48 border-4 border-white/30 rounded-full flex items-center justify-center relative z-10"
                            >
                                <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-xl transform rotate-45"></div>
                            </motion.div>

                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <h2 className="text-4xl md:text-5xl font-black text-white text-center drop-shadow-md tracking-wider">
                                    THE SCOPE<br />MATTERS
                                </h2>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute top-4 left-4 p-3 bg-secondary rounded-xl shadow-lg">
                                <div className="w-6 h-6 border-2 border-white rounded-full animate-spin-slow"></div>
                            </div>
                            <div className="absolute bottom-10 -left-6 ">
                                <button className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
                                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
