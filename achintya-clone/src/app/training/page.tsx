"use client";

import { motion } from "framer-motion";
import { CheckCircle, MousePointerClick, FileText, CreditCard, ChevronDown, ChevronUp, Search, ClipboardList } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { useState } from "react";
import { highlights, registrationSteps, trendingPrograms, otherPrograms, faqs } from "@/lib/data";

const ProgramCard = ({ program, index, isTrending = false }: { program: any, index: number, isTrending?: boolean }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={`flex flex-col bg-white border ${isTrending ? 'border-[#ED9529]/30 bg-orange-50' : 'border-gray-100'} rounded-2xl overflow-hidden hover:border-[#ED9529]/50 hover:shadow-2xl hover:shadow-[#ED9529]/10 transition-all group h-full relative shadow-sm`}
        >
            {isTrending && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-[#ED9529] to-[#C6C1EA] text-white text-xs font-bold px-3 py-1 rounded-bl-xl z-10">
                    TRENDING
                </div>
            )}
            <div className="p-8 flex-grow">
                {program.icon && (
                    <div className={`w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center text-${program.color}-600 mb-6 group-hover:scale-110 transition-transform border border-gray-100`}>
                        {program.icon}
                    </div>
                )}
                <h3 className={`text-2xl font-black text-gray-900 mb-4 group-hover:text-[#ED9529] transition-colors`}>{program.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed border-b border-gray-100 pb-6 min-h-[80px] font-bold">
                    {program.description}
                </p>
                <ul className="space-y-3">
                    {["24 X 7 Support", "Personalised Curriculum", "Free Certificate"].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-gray-600 font-bold">
                            <CheckCircle size={16} className="text-green-500 shrink-0" />
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>
            <div className={`p-6 ${isTrending ? 'bg-orange-100/50' : 'bg-gray-50/50'} mt-auto border-t border-gray-100`}>
                {program.slug ? (
                    <Link href={`/training/${program.slug}`}>
                        <Button className="w-full font-bold" variant={isTrending ? "primary" : "outline"}>View Details</Button>
                    </Link>
                ) : (
                    <Button className="w-full font-bold" variant={isTrending ? "primary" : "outline"}>View Details</Button>
                )}
            </div>
        </motion.div>
    );
};

const FAQItem = ({ item }: { item: { question: string, answer: string } }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-[#ED9529] transition-colors"
            >
                <span className="text-lg font-bold text-gray-900">{item.question}</span>
                {isOpen ? <ChevronUp className="text-[#ED9529]" /> : <ChevronDown className="text-gray-400" />}
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
            >
                <p className="text-gray-600 pb-6 leading-relaxed font-medium">
                    {item.answer}
                </p>
            </motion.div>
        </div>
    );
};

export default function TrainingPage() {
    return (
        <main className="min-h-screen bg-white pt-24 pb-20">
            {/* Hero Section */}
            <section className="text-center px-4 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <span className="text-[#ED9529] font-bold tracking-wider uppercase text-sm mb-4 block">
                        Unlock Your Potential
                    </span>
                    <h1 className="text-4xl md:text-7xl font-black mb-6 text-gray-900">
                        Your Future Starts <span className="gradient-text">Here</span>
                    </h1>
                    <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
                        Join our industry-leading training programs and kickstart your career in technology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg">Explore Courses</Button>
                        <Button variant="outline" size="lg">Talk to Counselor</Button>
                    </div>
                </motion.div>
            </section>

            {/* Key Highlights */}
            <section className="relative max-w-7xl mx-auto px-4 mb-32 overflow-hidden py-10">
                {/* Background Glows */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-[#ED9529]/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-1/2 right-1/4 translate-y-1/2 translate-x-1/2 w-96 h-96 bg-[#C6C1EA]/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="text-center mb-16 relative z-10">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Our Key <span className="gradient-text">Highlights</span></h2>
                    <p className="text-gray-500 font-medium max-w-2xl mx-auto">Experience a learning ecosystem designed for excellence, focusing on practical skills and industry standards.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.5,
                                ease: "easeOut"
                            }}
                            whileHover={{ y: -5 }}
                            className="glass-card p-8 rounded-3xl flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-[#ED9529] mb-6 group-hover:scale-110 group-hover:text-[#f1a953] transition-all duration-300 border border-white/10 shadow-inner">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-black text-white mb-2 group-hover:text-[#ED9529] transition-colors uppercase tracking-tight">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-medium">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Trending Programs - NEW SECTION */}
            <section id="trending" className="max-w-7xl mx-auto px-4 mb-32">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">Trending <span className="gradient-text">Training Programs</span></h2>
                        <p className="text-gray-600 font-medium">Top-rated courses chosen by thousands of students.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trendingPrograms.map((program, index) => (
                        <ProgramCard key={index} program={program} index={index} isTrending={true} />
                    ))}
                </div>
            </section>

            {/* Registration Flow */}
            <section className="max-w-7xl mx-auto px-4 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">How To <span className="gradient-text">Register?</span></h2>
                </div>
                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                        {registrationSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center text-center bg-transparent p-4"
                            >
                                <div className="w-20 h-20 bg-white border-2 border-[#ED9529]/30 rounded-full flex items-center justify-center text-[#ED9529] mb-6 shadow-xl shadow-orange-500/10">
                                    {step.icon}
                                </div>
                                <h3 className="text-lg font-black text-gray-900 mb-2">{step.title}</h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Explore All Programs */}
            <section id="all-programs" className="max-w-7xl mx-auto px-4 mb-32 transition-all">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Explore <span className="text-gray-400">All Certified Courses</span></h2>
                    {/* Search Bar Placeholder */}
                    <div className="max-w-md mx-auto relative mt-8">
                        <input
                            type="text"
                            placeholder="Search your favourite course..."
                            className="w-full bg-white border border-gray-200 rounded-full px-6 py-4 pl-12 text-gray-900 outline-none focus:border-[#ED9529] transition-colors shadow-sm font-bold placeholder:text-gray-400"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {otherPrograms.map((program, index) => (
                        <ProgramCard key={index} program={program} index={index} />
                    ))}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="max-w-3xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Frequently Asked <span className="text-gray-400">Questions</span></h2>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-2xl shadow-[#ED9529]/10">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} item={faq} />
                    ))}
                </div>
            </section>
        </main>
    );
}
