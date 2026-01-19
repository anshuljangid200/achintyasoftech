"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { staggerContainer } from "@/lib/animations";

// Mock Data
const blogPosts = [
    {
        id: 1,
        title: "Mastering Next.js 14 App Router",
        excerpt: "A deep dive into the new App Router, Server Components, and how they change the way we build React applications.",
        date: "Dec 15, 2024",
        readTime: "8 min",
        category: "Tech",
        image: "/images/blog-ai-study.jpg",
        slug: "mastering-nextjs-14"
    },
    {
        id: 2,
        title: "The Art of UI Animation",
        excerpt: "Exploring the principles of motion design and how to implement smooth, meaningful animations using Framer Motion.",
        date: "Dec 02, 2024",
        readTime: "5 min",
        category: "Design",
        image: "/images/code.jfif",
        slug: "art-of-ui-animation"
    },
    {
        id: 3,
        title: "Building Scalable Systems",
        excerpt: "Lessons learned from scaling a monolithic application to a microservices architecture serving millions of users.",
        date: "Nov 20, 2024",
        readTime: "12 min",
        category: "Architecture",
        image: "/images/business.jpg",
        slug: "building-scalable-systems"
    }
];

export default function Blog() {
    return (
        <section id="blog" className="py-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black mb-6">
                        Latest from <span className="gradient-text">Blog</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto font-medium">
                        Thoughts, tutorials, and insights on web development and design.
                    </p>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
                >
                    {blogPosts.map((post) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-[#ED9529]/30 hover:shadow-2xl hover:shadow-[#ED9529]/10 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full shadow-sm"
                        >
                            {/* Image */}
                            <div className="h-52 bg-gray-100 relative overflow-hidden">
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-[#ED9529] text-white text-xs px-3.5 py-1.5 rounded-full font-bold shadow-lg">
                                        {post.category}
                                    </span>
                                </div>
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent opacity-60" />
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

                                <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-[#ED9529] transition-colors line-clamp-2">
                                    <Link href={`/blog/${post.slug}`}>
                                        {post.title}
                                    </Link>
                                </h3>

                                <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow font-medium leading-relaxed">
                                    {post.excerpt}
                                </p>

                                <div className="pt-4 border-t border-gray-100 flex justify-end">
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="flex items-center gap-2 text-sm text-[#ED9529] hover:text-[#d8811d] font-bold group/link"
                                    >
                                        Read more
                                        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>

                <div className="text-center">
                    <Link href="/blog">
                        <Button variant="outline">
                            View All Posts
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
