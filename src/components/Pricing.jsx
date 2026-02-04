import { Check } from "lucide-react";

export default function Pricing() {
    return (
        <section
            id="pricing"
            className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
            {/* Emerald background glow */}
            <div className="absolute inset-0 bg-linear-to-b from-emerald-500/5 via-transparent to-transparent" />

            <div className="max-w-7xl mx-auto relative">
                {/* ===== HEADING ===== */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                        Simple, Transparent <br className="hidden lg:block" /> 
                        <span className="text-emerald-500">Pricing</span>
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Choose the plan that fits your team. Upgrade or downgrade anytime.
                    </p>
                </div>

                {/* ===== PRICING GRID ===== */}
                <div className="grid lg:grid-cols-3 gap-8 items-stretch">

                    {/* ================= STARTER ================= */}
                    <div className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-xl h-full flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/30 hover:bg-white/8">
                        <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Starter</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Perfect for individuals and small teams
                        </p>

                        <div className="mb-6">
                            <span className="text-5xl font-bold text-emerald-400 tracking-tight">$29</span>
                            <span className="text-gray-400 font-medium"> /month</span>
                        </div>

                        <ul className="space-y-3 text-gray-300 mb-8">
                            {[
                                "Up to 5 team members",
                                "10GB storage",
                                "Basic analytics",
                                "Email support",
                                "API access",
                                "Mobile app"
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-sm">
                                    <Check className="w-4 h-4 text-emerald-400 shrink-0" /> {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-lg bg-white/10 hover:bg-emerald-600 transition-colors duration-300 text-white font-bold mt-auto">
                            Get Started
                        </button>
                    </div>

                    {/* ================= PROFESSIONAL ================= */}
                    <div className="group relative bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-emerald-500/40 shadow-2xl h-full flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-emerald-500/20">
                        {/* Badge */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-emerald-500 text-xs font-bold text-white shadow-lg uppercase tracking-wider">
                            ★ Most Popular
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                            Professional
                        </h3>
                        <p className="text-gray-300 text-sm mb-6">
                            Best for growing businesses
                        </p>

                        <div className="mb-6">
                            <span className="text-5xl font-bold text-emerald-400 tracking-tight">$79</span>
                            <span className="text-gray-400 font-medium"> /month</span>
                        </div>

                        <ul className="space-y-3 text-gray-200 mb-8">
                            {[
                                "Up to 25 team members",
                                "100GB storage",
                                "Advanced analytics",
                                "Priority support",
                                "API access",
                                "Mobile app",
                                "Custom integrations",
                                "Advanced security"
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-sm">
                                    <Check className="w-4 h-4 text-emerald-400 shrink-0" /> {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-lg bg-linear-to-r from-emerald-600 to-teal-500 text-white font-bold shadow-lg hover:brightness-110 transition-all duration-300 mt-auto">
                            Get Started
                        </button>
                    </div>

                    {/* ================= ENTERPRISE ================= */}
                    <div className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-xl h-full flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/30 hover:bg-white/8">
                        <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                            Enterprise
                        </h3>
                        <p className="text-gray-400 text-sm mb-6">
                            For large organizations
                        </p>

                        <div className="mb-6">
                            <span className="text-5xl font-bold text-emerald-400 tracking-tight">$199</span>
                            <span className="text-gray-400 font-medium"> /month</span>
                        </div>

                        <ul className="space-y-3 text-gray-300 mb-8">
                            {[
                                "Unlimited team members",
                                "Unlimited storage",
                                "Enterprise analytics",
                                "24/7 phone support",
                                "API access",
                                "Dedicated account manager",
                                "Custom SLA"
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-sm">
                                    <Check className="w-4 h-4 text-emerald-400 shrink-0" /> {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-lg bg-white/10 hover:bg-emerald-600 transition-colors duration-300 text-white font-bold mt-auto">
                            Get Started
                        </button>
                    </div>
                </div>

                {/* ===== FOOTER CALL TO ACTION ===== */}
                <div className="mt-12 text-center">
                    <p className="text-gray-400 mb-2">
                        Need a custom plan ?{' '}
                        <a
                            href="#contact"
                            className="text-emerald-400 hover:text-emerald-300 transition-colors font-bold"
                        >
                            Contact our sales team
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}