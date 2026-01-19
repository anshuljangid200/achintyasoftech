"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Code2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

// Mock Data
const categories = ["All", "Web", "Mobile", "Design", "AI/ML"];

const projects = [
    {
        id: 1,
        title: "Project Alpha",
        category: "Web",
        description: "A full-stack e-commerce platform built with Next.js and Stripe integration.",
        tech: ["Next.js", "TypeScript", "Stripe", "Prisma"],
        image: "/images/work.jfif",
        links: { demo: "#", github: "#" }
    },
    {
        id: 2,
        title: "NeuroMind",
        category: "AI/ML",
        description: "AI-powered task management assistant that learns from your habits.",
        tech: ["Python", "TensorFlow", "React", "FastAPI"],
        image: "/images/ai.jfif",
        links: { demo: "#", github: "#" }
    },
    {
        id: 3,
        title: "CryptoDash",
        category: "Web",
        description: "Real-time cryptocurrency dashboard with live price tracking and charts.",
        tech: ["React", "Recharts", "CoinGecko API", "Tailwind"],
        image: "/images/code.jfif",
        links: { demo: "#", github: "#" }
    },
    {
        id: 4,
        title: "Mobile Fitness",
        category: "Mobile",
        description: "Cross-platform fitness tracking app with social features.",
        tech: ["React Native", "Firebase", "Redux"],
        image: "/images/ml.jfif",
        links: { demo: "#", github: "#" }
    },
    {
        id: 5,
        title: "Task Master",
        category: "Web",
        description: "A collaborative Kanban board for teams with real-time updates.",
        tech: ["Next.js", "Socket.io", "MongoDB"],
        image: "/images/business.jpg",
        links: { demo: "#", github: "#" }
    },
    {
        id: 6,
        title: "Weather App",
        category: "Mobile",
        description: "Beautiful weather forecast app with animated backgrounds.",
        tech: ["Flutter", "Dart", "WeatherAPI"],
        image: "/images/blog-ai-study.jpg",
        links: { demo: "#", github: "#" }
    }
];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="projects" className="py-20 bg-gray-50/30">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black mb-6">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto font-medium">
                        A collection of projects that showcase my passion for clean code and intuitive design.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrapjustify-center gap-2 mb-12">
                    <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-white shadow-sm rounded-full border border-gray-200">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeCategory === category
                                    ? "bg-[#ED9529] text-white shadow-lg shadow-orange-500/25"
                                    : "text-gray-500 hover:text-[#ED9529] hover:bg-gray-50"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-[#ED9529]/30 hover:shadow-2xl hover:shadow-[#ED9529]/10 transition-all duration-300 hover:-translate-y-2 shadow-sm"
                            >
                                {/* Image Area */}
                                <div className="h-56 bg-gray-100 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent opacity-80 z-10" />
                                    {/* Project Image */}
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />

                                    {/* Overlay Content */}
                                    <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#ED9529]/20 backdrop-blur-[2px] flex items-center justify-center gap-4">
                                        <a
                                            href={project.links.github}
                                            className="p-3 bg-white rounded-full text-gray-900 hover:bg-[#ED9529] hover:text-white hover:scale-110 transition-all shadow-xl"
                                            title="View Code"
                                        >
                                            <Github size={20} />
                                        </a>
                                        <a
                                            href={project.links.demo}
                                            className="p-3 bg-white rounded-full text-gray-900 hover:bg-[#C6C1EA] hover:text-white hover:scale-110 transition-all shadow-xl"
                                            title="Live Demo"
                                        >
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#ED9529] transition-colors">
                                            {project.title}
                                        </h3>
                                        <span className="text-xs px-2.5 py-1 bg-orange-50 rounded-lg text-[#ED9529] border border-[#ED9529]/10 font-bold">
                                            {project.category}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-medium">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-bold text-[#ED9529] bg-orange-50 px-2.5 py-1 rounded-lg border border-[#ED9529]/10"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                <div className="mt-12 text-center">
                    <Link href="/projects">
                        <Button variant="outline" rightIcon={<ExternalLink size={16} />}>
                            View All Projects
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
