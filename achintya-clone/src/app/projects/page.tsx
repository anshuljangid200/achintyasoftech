"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star, GitFork, Users, Check } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

// Detailed Project Data
const projects = [
    {
        id: 1,
        title: "Project Alpha",
        category: "Web",
        image: "https://placehold.co/800x600/png",
        description: "A comprehensive full-stack e-commerce platform built to scale. It features a complete shopping cart system, user authentication, payment processing with Stripe, and an admin dashboard for inventory management.",
        features: [
            "Real-time inventory tracking",
            "Stripe payment gateway integration",
            "User authentication with NextAuth",
            "Admin dashboard with analytics"
        ],
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Stripe"],
        stats: { stars: 124, forks: 45, users: "10k+" },
        links: { demo: "#", github: "#", caseStudy: "#" }
    },
    {
        id: 2,
        title: "NeuroMind",
        category: "AI/ML",
        image: "https://placehold.co/800x600/png",
        description: "An AI-powered personal productivity assistant that learns from your habits to suggest optimal work schedules and break times. Built with Python backend and React Native mobile app.",
        features: [
            "Machine learning behavior analysis",
            "Cross-platform mobile app",
            "Smart push notifications",
            "Weekly productivity reports"
        ],
        tech: ["Python", "FastAPI", "TensorFlow", "React Native", "Firebase"],
        stats: { stars: 89, forks: 12, users: "2k+" },
        links: { demo: "#", github: "#", caseStudy: "#" }
    },
    {
        id: 3,
        title: "EcoTrack",
        category: "Mobile",
        image: "https://placehold.co/800x600/png",
        description: "A mobile application designed to help users track their carbon footprint and suggest daily actionable changes to live a more sustainable lifestyle.",
        features: [
            "Carbon footprint calculator",
            "Daily eco-challenges",
            "Community leaderboard",
            "Educational resources hub"
        ],
        tech: ["Flutter", "Dart", "Firebase", "Google Maps API"],
        stats: { stars: 256, forks: 67, users: "50k+" },
        links: { demo: "#", github: "#", caseStudy: "#" }
    },
    {
        id: 5,
        title: "Task Master",
        category: "Web",
        image: "/images/business.jpg",
        description: "A collaborative Kanban board for teams with real-time updates using WebSockets. Features include drag-and-drop task management, team chat, and activity logging.",
        features: [
            "Real-time updates with Socket.io",
            "Drag and drop interface",
            "Team collaboration tools",
            "Activity feed"
        ],
        tech: ["Next.js", "Socket.io", "MongoDB", "Express"],
        stats: { stars: 156, forks: 34, users: "5k+" },
        links: { demo: "#", github: "#", caseStudy: "#" }
    },
    {
        id: 6,
        title: "Weather App",
        category: "Mobile",
        image: "/images/blog-ai-study.jpg",
        description: "A beautiful, minimalistic weather forecast application featuring dynamic animated backgrounds based on current weather conditions and detailed hourly forecasts.",
        features: [
            "Dynamic animated backgrounds",
            "Location-based weather data",
            "7-day forecast",
            "Severe weather alerts"
        ],
        tech: ["Flutter", "Dart", "WeatherAPI", "Provider"],
        stats: { stars: 342, forks: 89, users: "20k+" },
        links: { demo: "#", github: "#", caseStudy: "#" }
    }
];

const categories = ["All", "Web", "Mobile", "Design", "AI/ML"];

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <div className="pt-24 pb-20 min-h-screen bg-white">
            {/* Hero */}
            <section className="text-center mb-16 px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-black text-gray-900 mb-4"
                >
                    My <span className="gradient-text">Projects</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-600 max-w-2xl mx-auto font-medium"
                >
                    Here's a showcase of my technical projects, featuring full-stack applications,
                    AI experiments, and open-source contributions.
                </motion.p>
            </section>

            {/* Filter Tabs */}
            <div className="max-w-7xl mx-auto px-4 mb-12">
                <div className="flex flex-wrap justify-center gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-7 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeCategory === category
                                ? "bg-[#ED9529] text-white shadow-lg shadow-orange-500/25"
                                : "bg-gray-50 text-gray-500 hover:text-[#ED9529] hover:bg-gray-100 border border-gray-100"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Projects List */}
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 gap-12">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                                className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:border-[#ED9529]/30 transition-all shadow-2xl shadow-orange-900/5 group"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {/* Image Section */}
                                    <div className="relative h-64 lg:h-full min-h-[400px] bg-gray-50 group overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#ED9529]/10 to-[#C6C1EA]/10 z-10" />
                                        <div className="w-full h-full bg-gray-50 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center text-gray-300">
                                            {/* Placeholder */}
                                            <div className="text-8xl opacity-30 font-black">{project.category}</div>
                                        </div>

                                        {/* Overlay Links */}
                                        <div className="absolute inset-0 z-20 bg-[#ED9529]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                                            <Button variant="primary" className="font-bold" leftIcon={<ExternalLink size={18} />}>View Demo</Button>
                                            <Button variant="secondary" className="font-bold" leftIcon={<Github size={18} />}>Source Code</Button>
                                        </div>
                                    </div>

                                    {/* Info Section */}
                                    <div className="p-8 lg:py-16 lg:pr-16 flex flex-col justify-center">
                                        <div className="flex justify-between items-start mb-4">
                                            <h2 className="text-3xl font-black text-gray-900 mb-2 group-hover:text-[#ED9529] transition-colors">{project.title}</h2>
                                            <div className="flex gap-4 text-gray-400 text-sm font-bold">
                                                <div className="flex items-center gap-1"><Star size={14} className="text-yellow-500" /> {project.stats.stars}</div>
                                                <div className="flex items-center gap-1"><GitFork size={14} className="text-[#C6C1EA]" /> {project.stats.forks}</div>
                                            </div>
                                        </div>

                                        <p className="text-gray-600 mb-6 leading-relaxed font-medium">
                                            {project.description}
                                        </p>

                                        <div className="mb-6">
                                            <h3 className="text-gray-900 font-black mb-3 text-lg">Key Features</h3>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 font-bold">
                                                {project.features.map((feature, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mb-8">
                                            <h3 className="text-gray-900 font-black mb-3 text-lg">Technologies</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map(t => (
                                                    <span key={t} className="px-3.5 py-1.5 bg-orange-50 border border-[#ED9529]/10 rounded-lg text-xs font-bold text-[#ED9529]">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <Link href={project.links.demo}>
                                                <Button variant="primary" size="sm" className="font-bold" rightIcon={<ExternalLink size={16} />}>Live Demo</Button>
                                            </Link>
                                            <Link href={project.links.github}>
                                                <Button variant="outline" size="sm" className="font-bold" leftIcon={<Github size={16} />}>GitHub</Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
