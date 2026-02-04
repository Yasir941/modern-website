import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { codeExamples, floatingCards } from "../data/CodeExamples";

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [activeTab, setActiveTab] = useState("App.jsx");

    useEffect(() => {
        function handleMouseMove(e) {
            setMousePosition({
                x: e.clientX,
                y: e.clientY,
            });
        }

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const currentFloatingCard = floatingCards[activeTab];

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">

            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background: `radial-gradient(
                        600px circle at ${mousePosition.x}px ${mousePosition.y}px,
                        rgba(16, 185, 129, 0.15),
                        transparent 40%
                    )`,
                }}
            />

            <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

            <div className="max-w-7xl mx-auto text-center relative w-full">
                <div className="max-w-7xl mx-auto flex-col lg:grid lg:grid-cols-2 text-center lg:text-left gap-6 sm:gap-8 lg:gap-12 items-center relative">

                    {/* LEFT CONTENT */}
                    <div>
                        <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700">
                            <Sparkles className="w-4 h-4 text-emerald-400" />
                            <span className="text-xs sm:text-sm text-emerald-300">
                                Introducing Lumina AI
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-100 leading-[1.1] tracking-tight">
                            <span className="bg-linear-to-r from-white via-emerald-100 to-teal-100 bg-clip-text text-transparent block">
                                Code Faster
                            </span>
                            <span className="bg-linear-to-b from-emerald-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent block">
                                Build Better
                            </span>
                            <span className="bg-linear-to-r from-white via-emerald-100 to-teal-100 bg-clip-text text-transparent block">
                                With Lumina AI
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-8 sm:mb-10 animate-in slide-in-from-bottom duration-700 delay-200 leading-relaxed">
                            Accelerate your development workflow with intelligent code completion,
                            automated testing, and smart debugging. Ship production-ready code 10x faster.
                        </p>

                        {/* CTA BUTTONS */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-4 animate-in slide-in-from-bottom duration-700 delay-300">
                            <button className="group w-full sm:w-auto px-8 py-4 bg-linear-to-b from-emerald-600 to-emerald-400 rounded-lg font-bold text-base transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 text-white">
                                <span>Start Coding Free</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                            </button>

                            <button className="group w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg font-bold text-base transition-all duration-300 hover:bg-white/10 flex items-center justify-center space-x-2 text-white">
                                <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 duration-300 transition-colors">
                                    <Play className="w-4 h-4 fill-white" />
                                </div>
                                <span>Watch Demo</span>
                            </button>
                        </div>
                    </div>

                    {/* RIGHT CODE PANEL */}
                    <div className="relative order-2 w-full">
                        <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10">
                            <div className="bg-linear-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden h-70 sm:h-80 lg:h-100 border border-white/5 flex flex-col">

                                {/* IDE HEADER */}
                                <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10">
                                    <div className="flex items-center space-x-2">
                                        <div className="flex items-center space-x-1 sm:space-x-2">
                                            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                                            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                                            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-emerald-500" />
                                        </div>
                                        <span className="text-xs sm:text-sm text-gray-300 font-medium">
                                            Lumina AI
                                        </span>
                                    </div>

                                    <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                                </div>

                                <div className="p-3 sm:p-4 relative flex-1 flex flex-col min-h-0">
                                    {/* FILE TABS */}
                                    <div className="flex space-x-1 sm:space-x-2 mb-3 sm:mb-4 overflow-x-auto no-scrollbar">
                                        {["App.jsx", "Hero.jsx", "Navbar.jsx"].map(tab => (
                                            <button
                                                key={tab}
                                                onClick={() => setActiveTab(tab)}
                                                className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${
                                                    activeTab === tab
                                                        ? "bg-emerald-500/30 text-white border-emerald-400/20"
                                                        : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                                                } transition-all duration-200 whitespace-nowrap font-medium`}
                                            >
                                                {tab}
                                            </button>
                                        ))}
                                    </div>

                                    {/* CODE CONTENT */}
                                    <div className="relative overflow-hidden flex-1 rounded-lg">
                                        <SyntaxHighlighter
                                            language="javascript"
                                            style={nightOwl}
                                            customStyle={{
                                                margin: 0,
                                                padding: '1.25rem',
                                                borderRadius: "8px",
                                                fontSize: "13px",
                                                lineHeight: "1.6",
                                                height: "100%",
                                                border: "1px solid rgba(255,255,255,0.05)",
                                                background: "rgba(0,0,0,0.2)"
                                            }}
                                        >
                                            {codeExamples[activeTab]}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>
                            </div>

                            {/* FLOATING CARD */}
                            <div
                                className={`hidden lg:block absolute bottom-4 right-4 transform translate-x-8 translate-y-8 w-72 ${currentFloatingCard.bgColor} backdrop-blur-xl rounded-xl p-4 border border-white/20 shadow-2xl animate-in zoom-in duration-300`}
                            >
                                <div className="flex items-center space-x-2 mb-2">
                                    <div className={`w-6 h-6 ${currentFloatingCard.iconColor} flex items-center justify-center text-sm font-bold`}>
                                        {currentFloatingCard.icon}
                                    </div>
                                    <span className={`text-sm font-bold ${currentFloatingCard.textColor}`}>
                                        {currentFloatingCard.title}
                                    </span>
                                </div>

                                <div className={`text-sm text-left leading-relaxed ${currentFloatingCard.contentColor}`}>
                                    {currentFloatingCard.content}
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}