"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
    const [showTopBtn, setShowTopBtn] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 400) {
                setShowTopBtn(true);
            } else {
                setShowTopBtn(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#ED9529]/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 relative z-10">
                <div className="space-y-4">
                    <Link href="/">
                        <img
                            src="/logo.png"
                            alt="Achintya Logo"
                            className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                        />
                    </Link>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-xs font-medium">
                        Crafting digital solutions with passion and precision.
                        Constantly pushing boundaries and exploring new horizons.
                        <br />
                        <span className="text-[#ED9529] mt-2 block font-bold">Towards Infinity....</span>
                    </p>
                </div>

                <div>
                    <h3 className="text-gray-900 font-bold mb-6">Quick Links</h3>
                    <ul className="space-y-3">
                        {[
                            { name: "Home", href: "/" },
                            { name: "About", href: "#about" },
                            { name: "Projects", href: "/projects" },
                            { name: "Blog", href: "/blog" },
                            { name: "Contact", href: "#contact" },
                        ].map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-gray-600 hover:text-[#ED9529] transition-colors text-sm font-semibold flex items-center gap-2 group"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#ED9529] opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-gray-900 font-bold mb-6">Connect</h3>
                    <div className="flex gap-4 mb-6">
                        {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#ED9529] hover:text-white transition-all duration-300 hover:-translate-y-1 border border-gray-100 shadow-sm"
                            >
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                    <div className="bg-gray-50 rounded-lg p-1 flex border border-gray-200">
                        <input
                            type="email"
                            placeholder="Stay updated..."
                            className="bg-transparent text-sm text-gray-900 px-3 py-2 outline-none w-full placeholder:text-gray-400 font-medium"
                        />
                        <button className="bg-[#ED9529] hover:bg-[#d8811d] text-white text-xs px-4 py-2 rounded-md transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                <p className="text-gray-500 text-xs font-medium">
                    © {new Date().getFullYear()} Achintya. All rights reserved.
                </p>
                <div className="flex gap-6">
                    <Link href="/privacy" className="text-gray-500 hover:text-[#ED9529] text-xs transition-colors font-medium">Privacy Policy</Link>
                    <Link href="/terms" className="text-gray-500 hover:text-[#ED9529] text-xs transition-colors font-medium">Terms and Conditions</Link>
                </div>
            </div>

            <AnimatePresence>
                {showTopBtn && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        onClick={scrollToTop}
                        className="fixed bottom-8 right-8 w-12 h-12 bg-[#ED9529] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#d8811d] z-50 hover:shadow-orange-500/25 transition-all"
                    >
                        <ArrowUp size={20} />
                    </motion.button>
                )}
            </AnimatePresence>
        </footer>
    );
}
