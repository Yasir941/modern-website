import { useEffect, useState } from "react";

export default function Features() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <section
            id="features"
            className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
            {/* Emerald mouse glow */}
            <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                    background: `radial-gradient(
            600px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(16, 185, 129, 0.15),
            transparent 40%
          )`,
                }}
            />

            <div className="max-w-7xl mx-auto relative">
                {/* ===== HEADING ===== */}
                <div className="text-center mb-28">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                        <span className="bg-linear-to-b from-white to-gray-300 bg-clip-text text-transparent">
                            Your Complete Development
                        </span>
                        <br className="hidden lg:block" />
                        <span className="text-emerald-500"> Workflow</span>
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Everything you need to build, test, and deploy applications with Lumina's AI-powered development tools.
                    </p>
                </div>

                {/* ================= FEATURE 1 ================= */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
                    {/* Card */}
                    <div className="relative order-2 lg:order-1">
                        <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10 shadow-2xl">
                            <div className="bg-linear-to-br from-gray-900/50 to-gray-800/50 rounded-lg overflow-hidden border border-white/5">
                                <div className="flex items-center px-3 py-2 bg-white/5 border-b border-white/10">
                                    <div className="flex space-x-2">
                                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                                        <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                                    </div>
                                    <span className="ml-3 text-xs text-gray-300">
                                        Lumina Code Completion
                                    </span>
                                </div>
                                <pre className="p-4 text-sm text-gray-200">
                                    {`function handleSubmit() {
  // Lumina suggests next line
  const data = await fetch("/api/submit");
  // Auto-completed by AI
}`}
                                </pre>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="order-1 lg:order-2">
                        <h3 className="text-3xl font-bold mb-4 text-white tracking-tight">
                            AI Code Completion
                        </h3>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            Intelligent code suggestions powered by advanced AI that learns
                            from your coding patterns. Get real-time assistance with syntax,
                            logic, and best practices.
                        </p>
                    </div>
                </div>

                {/* ================= FEATURE 2 ================= */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
                    {/* Text */}
                    <div className="order-1">
                        <h3 className="text-3xl font-bold mb-4 text-white tracking-tight">
                            Automated Testing
                        </h3>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            Generate comprehensive test suites automatically. Our AI analyzes
                            your code and creates unit tests, integration tests, and edge case
                            coverage.
                        </p>
                    </div>

                    {/* Card */}
                    <div className="relative order-2">
                        <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10 shadow-2xl">
                            <div className="bg-linear-to-br from-gray-900/50 to-gray-800/50 rounded-lg overflow-hidden border border-white/5">
                                <div className="flex items-center px-3 py-2 bg-white/5 border-b border-white/10">
                                    <div className="flex space-x-2">
                                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                                        <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                                    </div>
                                    <span className="ml-3 text-xs text-gray-300">
                                        Automated Testing
                                    </span>
                                </div>
                                <pre className="p-4 text-sm text-gray-200">
                                    {`describe("User Authentication", () => {
  it("should login successfully", () => {
    // Auto-generated tests by Lumina
  });
});`}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= FEATURE 3 ================= */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Card */}
                    <div className="relative order-2 lg:order-1">
                        <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10 shadow-2xl">
                            <div className="bg-linear-to-br from-gray-900/50 to-gray-800/50 rounded-lg overflow-hidden border border-white/5">
                                <div className="flex items-center px-3 py-2 bg-white/5 border-b border-white/10">
                                    <div className="flex space-x-2">
                                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                                        <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                                    </div>
                                    <span className="ml-3 text-xs text-gray-300">
                                        Smart Debugging
                                    </span>
                                </div>
                                <pre className="p-4 text-sm">
                                    <span className="text-red-400">⚠ Error detected in line 15</span>{"\n"}
                                    <span className="text-emerald-400 font-medium">
                                        const result = await processData(input);
                                    </span>{"\n"}
                                    <span className="text-emerald-400 font-medium">✔ Bug resolved automatically</span>
                                </pre>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="order-1 lg:order-2">
                        <h3 className="text-3xl font-bold mb-4 text-white tracking-tight">
                            Smart Debugging
                        </h3>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            Identify and fix bugs before they reach production. AI-powered
                            error detection and resolution suggestions help you debug faster.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}