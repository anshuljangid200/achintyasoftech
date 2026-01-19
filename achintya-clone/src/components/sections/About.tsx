"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Download } from "lucide-react";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer, fadeInLeft, fadeInRight } from "@/lib/animations";
import Image from "next/image";

const skills = [
    "React / Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "UI/UX Design",
    "GraphQL",
    "PostgreSQL",
    "AWS",
];

export default function About() {
    return (
        <section id="about" className="py-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                    {/* Left Column: Image */}
                    <motion.div variants={fadeInLeft} className="relative mx-auto md:mx-0">
                        <div className="w-80 h-80 md:w-[450px] md:h-[450px] relative z-10">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#ED9529] to-[#C6C1EA] rounded-2xl rotate-6 opacity-20 blur-lg" />
                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-xl">
                                <Image
                                    src="/images/team.jfif"
                                    alt="About Us"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4 mt-8 justify-center md:justify-start">
                            {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#ED9529] hover:text-white transition-colors border border-gray-200"
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div variants={fadeInRight}>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            About <span className="gradient-text">Us</span>
                        </h2>

                        <div className="space-y-4 text-gray-600 leading-relaxed mb-8 font-medium">
                            <p>
                                Achintya is leading web development company. Development is the work involved in developing a application for your business. Web development can range from developing a simple single static page of plain text to complex web applications, electronic businesses, and social network services.
                            </p>
                            <p>
                                A more comprehensive list of tasks to which Web development commonly refers, may include Web engineering, Web design, Web content development, client liaison, client-side/server-side scripting, Web server and network security configuration, and e-commerce development.
                            </p>
                            <p>
                                We deal in web application development and digital marketing. We also provide training and internships to students as well as working professionals.
                            </p>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-gray-900 font-bold mb-4">Our Brands</h3>
                            <div className="flex flex-wrap gap-4">
                                {["ACHINTYA®", "JAGATGYAN®", "MARK2FIT®"].map((brand, index) => (
                                    <span
                                        key={index}
                                        className="px-6 py-3 bg-white text-[#ED9529] font-black rounded-xl border border-[#ED9529]/20 hover:border-[#ED9529] hover:shadow-xl hover:shadow-[#ED9529]/10 transition-all cursor-default tracking-widest shadow-sm"
                                    >
                                        {brand}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-gray-900 font-bold mb-4">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-orange-50 text-[#ED9529] rounded-full text-sm font-semibold border border-[#ED9529]/20 hover:border-[#ED9529] transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
