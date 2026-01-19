"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";



export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/#about" },
        {
            name: "Our Services",
            href: "/services",
            submenu: [
                { name: "Development", href: "/services#development" },
                { name: "Training", href: "/training" },
                { name: "Internship", href: "/services#internship" }
            ]
        },
        { name: "Projects", href: "/projects" },
        { name: "Blog", href: "/blog" },
        { name: "Terms", href: "/terms" },
        { name: "Contact", href: "/#contact" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "h-16 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-md"
                : "h-20 bg-gradient-to-b from-white/80 to-transparent backdrop-blur-sm"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <img
                        src="/logo.png"
                        alt="Achintya Logo"
                        className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group"
                            onMouseEnter={() => setActiveDropdown(link.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                href={link.href}
                                className={`relative text-sm font-bold transition-colors hover:text-[#ED9529] flex items-center gap-1 ${pathname === link.href ? "text-[#ED9529]" : "text-gray-600"
                                    }`}
                            >
                                {link.name}
                                {link.submenu && (
                                    <Menu size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                                )}
                                {pathname === link.href && !link.submenu && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#ED9529] to-[#C6C1EA]"
                                    />
                                )}
                            </Link>

                            {/* Dropdown Menu */}
                            {link.submenu && (
                                <AnimatePresence>
                                    {activeDropdown === link.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48"
                                        >
                                            <div className="bg-white/95 backdrop-blur-xl border border-gray-200 rounded-xl overflow-hidden shadow-2xl p-2 flex flex-col gap-1">
                                                {link.submenu.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        href={subItem.href}
                                                        className="text-gray-600 hover:text-[#ED9529] hover:bg-orange-50 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-900"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed inset-0 top-16 bg-white md:hidden flex flex-col items-center justify-start pt-20 gap-6 z-40 overflow-y-auto"
                    >
                        {navLinks.map((link, i) => (
                            <div key={link.name} className="flex flex-col items-center gap-4 w-full px-8">
                                <Link
                                    href={link.href}
                                    className="text-2xl font-black text-gray-800 hover:text-[#ED9529] transition-colors"
                                    onClick={() => !link.submenu && setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                                {link.submenu && (
                                    <div className="flex flex-col items-center gap-4 w-full bg-white/5 rounded-xl p-4">
                                        {link.submenu.map((subItem) => (
                                            <Link
                                                key={subItem.name}
                                                href={subItem.href}
                                                className="text-lg text-gray-400 hover:text-white"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {subItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
