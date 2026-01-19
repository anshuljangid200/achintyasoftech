"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.jfif"
                    alt="Hero Background"
                    fill
                    className="object-cover opacity-5"
                    priority
                />
                <div className="absolute inset-0 bg-white/40" />
            </div>

            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#ED9529]/5 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#C6C1EA]/5 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute top-[20%] right-[20%] w-[20%] h-[20%] bg-[#ED9529]/5 rounded-full blur-[80px]" />
            </div>

            <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="relative z-10 text-center px-4 max-w-5xl mx-auto"
            >
                <motion.div variants={fadeInUp} className="mb-4">
                    <span className="text-sm md:text-base text-[#ED9529] font-medium tracking-[0.3em] uppercase border border-[#ED9529]/20 px-6 py-2 rounded-full bg-[#ED9529]/5 shadow-sm">
                        Welcome to Achintya Softech
                    </span>
                </motion.div>

                <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
                    <span className="gradient-text">ACHINTYA</span>
                    <br />
                    <span className="text-4xl md:text-6xl text-gray-800 mt-2 block font-bold">
                        Develop. Design. Deploy.
                    </span>
                </motion.h1>

                <motion.p
                    variants={fadeInUp}
                    className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
                >
                    Achintya is leading web development company. We deal in web application development and digital marketing. We also provide training and internships to students as well as working professionals.
                </motion.p>

                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col md:flex-row items-center justify-center gap-4"
                >
                    <Link href="#projects">
                        <Button size="lg" rightIcon={<ArrowRight size={18} />}>
                            Explore Work
                        </Button>
                    </Link>
                    <Link href="#contact">
                        <Button
                            variant="outline"
                            size="lg"
                            leftIcon={<Mail size={18} />}
                        >
                            Contact Me
                        </Button>
                    </Link>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ArrowDown className="text-[#ED9529]" size={24} />
                </motion.div>
            </motion.div>
        </section>
    );
}
