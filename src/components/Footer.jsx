import React from "react";
import { Twitter, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: ["About", "Blog", "Careers", "Press", "Partners"],
    resources: ["Documentation", "Help Center", "Community", "API Reference", "Status"],
    legal: ["Privacy", "Terms", "Cookie Policy", "Licenses", "Compliance"],
  };

  return (
    <footer className="bg-[#0a0c10] border-t border-white/5 pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand and Description */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              {/* Thunder Logo */}
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
                <svg 
                  viewBox="0 0 24 24" 
                  className="w-8 h-8 md:w-9 md:h-9 fill-emerald-500 relative z-10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M13 10V3L4 14H11V21L20 10H13Z" />
                </svg>
              </div>
              <span className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight">
                <span className="text-white">Lumina</span>
                <span className="text-emerald-400">.ai</span>
              </span>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              Empowering modern teams with next-generation AI development tools and seamless workflow automation.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              {[Twitter, Github, Linkedin, Mail].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all duration-300"
                  aria-label="Social Link"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Company Column */}
            <div>
              <h4 className="text-white font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="text-white font-semibold mb-6">Resources</h4>
              <ul className="space-y-4">
                {footerLinks.resources.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h4 className="text-white font-semibold mb-6">Legal</h4>
              <ul className="space-y-4">
                {footerLinks.legal.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {currentYear} Lumina AI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}