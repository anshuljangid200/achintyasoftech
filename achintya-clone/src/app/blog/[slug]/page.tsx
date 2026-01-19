"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Share2, Twitter, Linkedin, Facebook, Copy } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

// Mock Data (would ideally come from a CMS or markdown files)
const post = {
    title: "Mastering Next.js 14 App Router",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    author: {
        name: "Achintya",
        avatar: "https://placehold.co/100x100/png",
        bio: "Full Stack Developer & UI/UX Enthusiast"
    },
    category: "Tech",
    image: "https://placehold.co/1200x600/png",
    content: `
    <h2>Introduction</h2>
    <p>The release of Next.js 14 brought significant stability improvements to the App Router. In this guide, we'll explore how to leverage Server Components to build faster, more efficient applications.</p>
    
    <h3>Why Server Components?</h3>
    <p>React Server Components allow you to write UI that can be rendered and optionally cached on the server. In Next.js, the rendering work is further split by route segments to enable streaming and partial rendering.</p>
    
    <blockquote>"Server Components allow developers to better leverage server infrastructure." - React Team</blockquote>

    <h3>Key Features</h3>
    <ul>
      <li><strong>Data Fetching:</strong> Fetch data directly in your components without useEffect.</li>
      <li><strong>Caching:</strong> Automatic caching for improved performance.</li>
      <li><strong>Streaming:</strong> Instantly render parts of the UI while data fetches.</li>
    </ul>

    <h3>Code Example</h3>
    <pre><code>async function getData() {
  const res = await fetch('https://api.example.com/data')
  if (!res.ok) throw new Error('Failed to fetch data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return &lt;main&gt;{data.message}&lt;/main&gt;
}</code></pre>

    <h2>Conclusion</h2>
    <p>The App Router represents a paradigm shift in how we build React applications. Embracing it allows for better performance and developer experience.</p>
  `,
    relatedPosts: [
        { title: "React Server Components vs Client Components", slug: "rsc-vs-cc" },
        { title: "Optimizing Next.js Images", slug: "optimizing-images" },
        { title: "Tailwind CSS Best Practices", slug: "tailwind-best-practices" }
    ]
};

export default function BlogPost({ params }: { params: { slug: string } }) {
    // In a real app, use params.slug to fetch data

    return (
        <div className="min-h-screen pb-20">
            {/* Progress Bar (simplified) */}
            <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-50">
                <div className="h-full bg-[#ED9529] w-1/3" /> {/* Fixed width for demo */}
            </div>

            {/* Hero */}
            <div className="h-[60vh] relative mb-12">
                <div className="absolute inset-0 bg-gray-900">
                    {/* Placeholder for real image */}
                    <div className="w-full h-full bg-gradient-to-br from-[#ED9529]/50 to-black" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="absolute top-24 left-4 md:left-12 z-20">
                    <Link href="/blog">
                        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} />}>
                            Back to Blog
                        </Button>
                    </Link>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 max-w-5xl">
                    <span className="bg-[#ED9529] text-white text-sm px-3 py-1 rounded-full font-medium mb-4 inline-block">
                        {post.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-6 text-gray-300">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gray-700 rounded-full" />
                            <div>
                                <p className="text-sm font-medium text-white">{post.author.name}</p>
                                <p className="text-xs text-gray-400">{post.date}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <Clock size={16} /> {post.readTime}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
                {/* Article Content */}
                <article className="prose prose-invert prose-lg max-w-none">
                    <div dangerouslySetInnerHTML={{ __html: post.content }} />

                    {/* Share Buttons Mobile */}
                    <div className="flex gap-4 mt-8 lg:hidden">
                        <button className="p-2 bg-gray-800 rounded-full text-blue-400"><Twitter size={20} /></button>
                        <button className="p-2 bg-gray-800 rounded-full text-blue-600"><Linkedin size={20} /></button>
                        <button className="p-2 bg-gray-800 rounded-full text-blue-500"><Facebook size={20} /></button>
                        <button className="p-2 bg-gray-800 rounded-full text-gray-400"><Copy size={20} /></button>
                    </div>
                </article>

                {/* Sidebar */}
                <aside className="hidden lg:block space-y-8">
                    <div className="sticky top-24 space-y-8">
                        {/* Table of Contents */}
                        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                            <h3 className="font-bold mb-4 text-white">Table of Contents</h3>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li className="hover:text-[#ED9529] cursor-pointer">Introduction</li>
                                <li className="hover:text-[#ED9529] cursor-pointer ml-4">Why Server Components?</li>
                                <li className="hover:text-[#ED9529] cursor-pointer ml-4">Key Features</li>
                                <li className="hover:text-[#ED9529] cursor-pointer ml-4">Code Example</li>
                                <li className="hover:text-[#ED9529] cursor-pointer">Conclusion</li>
                            </ul>
                        </div>

                        {/* Share Buttons */}
                        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                            <h3 className="font-bold mb-4 text-white">Share this post</h3>
                            <div className="flex flex-col gap-3">
                                <button className="flex items-center gap-3 w-full p-2 hover:bg-white/5 rounded transition-colors text-gray-400 hover:text-white">
                                    <Twitter size={18} className="text-blue-400" /> Twitter
                                </button>
                                <button className="flex items-center gap-3 w-full p-2 hover:bg-white/5 rounded transition-colors text-gray-400 hover:text-white">
                                    <Linkedin size={18} className="text-blue-600" /> LinkedIn
                                </button>
                                <button className="flex items-center gap-3 w-full p-2 hover:bg-white/5 rounded transition-colors text-gray-400 hover:text-white">
                                    <Facebook size={18} className="text-blue-500" /> Facebook
                                </button>
                                <button className="flex items-center gap-3 w-full p-2 hover:bg-white/5 rounded transition-colors text-gray-400 hover:text-white">
                                    <Copy size={18} /> Copy Link
                                </button>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Related Posts */}
            <div className="max-w-7xl mx-auto px-4 mt-20 pt-12 border-t border-gray-800">
                <h3 className="text-2xl font-bold mb-8">You May Also Like</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {post.relatedPosts.map((related, i) => (
                        <Link key={i} href="#" className="group block bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-[#ED9529]/50 transition-colors">
                            <h4 className="font-bold group-hover:text-[#ED9529] transition-colors">{related.title}</h4>
                            <span className="text-sm text-[#ED9529] mt-2 inline-block">Read article &rarr;</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
