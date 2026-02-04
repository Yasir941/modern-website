import React from "react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Senior Developer",
    image: "https://images.pexels.com/photos/3678466/pexels-photo-3678466.jpeg?auto=compress&cs=tinysrgb&w=150",
    content: "This AI-powered development platform has revolutionized how we write code. The intelligent suggestions save us hours every day.",
  },
  {
    name: "Maryam",
    role: "Data Analyst",
    image: "https://images.pexels.com/photos/3756941/pexels-photo-3756941.jpeg?auto=compress&cs=tinysrgb&w=150",
    content: "Integration was seamless. We went from setup to deployment in under an hour, and the automated debugging has doubled our team's shipping velocity.",
  },
  {
    name: "James",
    role: "Web-developer",
    image: "https://images.pexels.com/photos/7255290/pexels-photo-7255290.jpeg?auto=compress&cs=tinysrgb&w=150",
    content: "The perfect bridge between design and code. It has completely eliminated the friction between our frontend and backend teams, making handovers a thing of the past.",
  },
];

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0c10] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:items-start">
        
        {/* ===== LEFT SIDE: HEADING (Sticky on Desktop) ===== */}
        <div className="lg:w-1/2 lg:sticky lg:top-32 text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
            What developers <br className="hidden lg:block" /> 
            are <span className="text-emerald-500">saying</span> about us
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
            Everything you need to build, test, and deploy applications with Lumina's AI-powered development tools. Join thousands of developers shipping faster today.
          </p>
          
          {/* Emerald accent bar */}
          <div className="mt-8 hidden lg:block">
            <div className="h-1 w-20 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
          </div>
        </div>

        {/* ===== RIGHT SIDE: TESTIMONIALS LIST ===== */}
        <div className="lg:w-1/2 space-y-6">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="relative bg-[#11141b] border border-white/5 rounded-2xl p-8 md:p-10 transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#161a23] group"
            >
              {/* Emerald Quote Icon */}
              <span className="absolute top-10 left-6 text-emerald-500 text-2xl font-serif opacity-50 group-hover:opacity-100 transition-opacity">
                "
              </span>

              <div className="pl-6">
                <p className="text-gray-200 text-lg leading-relaxed mb-8">
                  {t.content}
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10"
                  />
                  <div className="flex flex-col">
                    <span className="text-white font-semibold text-base leading-none">
                        {t.name}
                    </span>
                    <span className="text-emerald-500/80 text-sm mt-1">
                        {t.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}