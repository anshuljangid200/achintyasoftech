"use client";

import { motion } from "framer-motion";
import { Code2, BookOpen, GraduationCap, ArrowRight, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ServicesPage() {
    const services = [
        {
            id: "development",
            title: "Web Development",
            icon: <Code2 size={48} />,
            description: "We build scalable, high-performance web applications using cutting-edge technologies.",
            features: [
                "Custom Website Development",
                "E-commerce Solutions",
                "Progressive Web Apps (PWA)",
                "API Integration & Development"
            ],
            color: "#ED9529"
        },
        {
            id: "training",
            title: "Professional Training",
            icon: <BookOpen size={48} />,
            description: "Comprehensive training programs to upgrade your technical skills and industry knowledge.",
            features: [
                "Full Stack Web Development",
                "Data Structures & Algorithms",
                "System Design",
                "One-on-One Mentorship"
            ],
            color: "#C6C1EA"
        },
        {
            id: "internship",
            title: "Internship Program",
            icon: <GraduationCap size={48} />,
            description: "Gain hands-on experience working on real-world projects with our internship program.",
            features: [
                "Live Project Experience",
                "Certificate of Completion",
                "Job Placement Assistance",
                "Industry Expert Guidance"
            ],
            color: "#ED9529"
        }
    ];

    return (
        <main className="min-h-screen bg-white">
            <div className="pt-24 pb-20">
                {/* Hero */}
                <section className="text-center mb-20 px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black mb-6 text-gray-900"
                    >
                        Our <span className="gradient-text">Services</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto text-lg font-medium"
                    >
                        Empowering businesses and individuals with top-tier development services and educational programs.
                    </motion.p>
                </section>

                {/* Services Grid */}
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                id={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-white border border-gray-100 rounded-2xl p-8 hover:bg-gray-50/50 transition-all hover:border-[#ED9529]/30 hover:shadow-2xl hover:shadow-[#ED9529]/10 shadow-sm"
                            >
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border"
                                    style={{ backgroundColor: `${service.color}15`, color: service.color, borderColor: `${service.color}30` }}
                                >
                                    {service.icon}
                                </div>
                                <h2 className="text-2xl font-black text-gray-900 mb-4">{service.title}</h2>
                                <p className="text-gray-600 mb-8 leading-relaxed font-medium">
                                    {service.description}
                                </p>
                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-gray-600 font-bold">
                                            <Check size={16} style={{ color: service.color }} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    variant="outline"
                                    className="w-full group-hover:bg-[#ED9529] group-hover:text-white group-hover:border-transparent font-bold"
                                    rightIcon={<ArrowRight size={16} />}
                                >
                                    Learn More
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
