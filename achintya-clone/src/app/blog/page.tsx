"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

// Mock Data
const allPosts = [
    {
        id: 1,
        title: "Mastering Next.js 14 App Router",
        excerpt: "A deep dive into the new App Router, Server Components, and how they change the way we build React applications.",
        date: "Dec 15, 2024",
        readTime: "8 min",
        category: "Tech",
        image: "https://placehold.co/600x400/png",
        slug: "mastering-nextjs-14",
        tags: ["React", "Next.js", "Web Dev"]
    },
    {
        id: 2,
        title: "The Art of UI Animation",
        excerpt: "Exploring the principles of motion design and how to implement smooth, meaningful animations using Framer Motion.",
        date: "Dec 02, 2024",
        readTime: "5 min",
        category: "Design",
        image: "https://placehold.co/600x400/png",
        slug: "art-of-ui-animation",
        tags: ["Design", "Animation", "UX"]
    },
    {
        id: 3,
        title: "Building Scalable Systems",
        excerpt: "Lessons learned from scaling a monolithic application to a microservices architecture serving millions of users.",
        date: "Nov 20, 2024",
        readTime: "12 min",
        category: "Architecture",
        image: "https://placehold.co/600x400/png",
        slug: "building-scalable-systems",
        tags: ["Backend", "Microservices", "System Design"]
    },
    {
        id: 4,
        title: "Introduction to Tailwind CSS",
        excerpt: "Why utility-first CSS frameworks are gaining popularity and how to get started with Tailwind CSS.",
        date: "Nov 15, 2024",
        readTime: "6 min",
        category: "Tech",
        image: "https://placehold.co/600x400/png",
        slug: "introduction-to-tailwind-css",
        tags: ["CSS", "Web Dev", "Tailwind"]
    },
    {
        id: 5,
        title: "Understanding React Server Components",
        excerpt: "A comprehensive guide to React Server Components and how they improve performance and developer experience.",
        date: "Oct 28, 2024",
        readTime: "9 min",
        category: "Tech",
        image: "https://placehold.co/600x400/png",
        slug: "react-server-components",
        tags: ["React", "Next.js", "Performance"]
    },
    {
        id: 6,
        title: "A Designer's Guide to Accessibility",
        excerpt: "Best practices for designing inclusive web experiences that work for everyone, including those with disabilities.",
        date: "Oct 10, 2024",
        readTime: "7 min",
        category: "Design",
        image: "https://placehold.co/600x400/png",
        slug: "accessibility-guide",
        tags: ["Design", "Accessibility", "A11y"]
    }
];

const categories = ["All", "Tech", "Design", "Architecture"];

export default function BlogPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredPosts = allPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === "All" || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-24 pb-20 min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-b from-orange-50 to-transparent py-16 mb-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black text-gray-900 mb-4"
                    >
                        Blog
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto font-medium"
                    >
                        Thoughts, stories, and ideas about web development, design, and everything in between.
                    </motion.p>
                </div>
            </section>

            {/* Search and Filters */}
            <div className="max-w-7xl mx-auto px-4 mb-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search posts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#ED9529] transition-all shadow-sm font-bold placeholder:text-gray-400"
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat
                                    ? "bg-[#ED9529] text-white shadow-lg shadow-orange-500/20"
                                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Blog Grid */}
            <div className="max-w-7xl mx-auto px-4">
                {filteredPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post, i) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-[#ED9529]/30 hover:shadow-2xl hover:shadow-[#ED9529]/10 transition-all duration-300 flex flex-col h-full shadow-sm hover:-translate-y-2"
                            >
                                {/* Image */}
                                <div className="h-56 bg-gray-100 relative overflow-hidden">
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className="bg-[#ED9529] text-white text-xs px-3.5 py-1.5 rounded-full font-bold shadow-lg">
                                            {post.category}
                                        </span>
                                    </div>
                                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 group-hover:scale-105 transition-transform duration-500" />
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-bold">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} />
                                            <span>{post.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} />
                                            <span>{post.readTime} read</span>
                                        </div>
                                    </div>

                                    <h2 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-[#ED9529] transition-colors line-clamp-2">
                                        <Link href={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h2>

                                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 font-medium leading-relaxed">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto flex justify-between items-center">
                                        <div className="flex gap-2">
                                            {post.tags.slice(0, 2).map(tag => (
                                                <span key={tag} className="text-xs bg-orange-50 text-[#ED9529] px-2.5 py-1 rounded-lg border border-[#ED9529]/10 font-bold">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                        <Link href={`/blog/${post.slug}`} className="text-white bg-[#ED9529] hover:bg-[#d8811d] p-2.5 rounded-full shadow-lg shadow-orange-500/20 transition-all hover:scale-110">
                                            <ArrowRight size={20} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-gray-500 text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-bold mb-2">No posts found</h3>
                        <p className="text-gray-400">Try adjusting your search or filters.</p>
                        <button
                            onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}
                            className="mt-4 text-[#ED9529] hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
