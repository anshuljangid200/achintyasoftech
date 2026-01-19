"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Download, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import BrochureModal from "@/components/ui/BrochureModal";
import { highlights, pricingPlans, faqs, trendingPrograms } from "@/lib/data";

interface Props {
    params: Promise<{ slug: string }>;
}

export default function CoursePage({ params }: Props) {
    const { slug } = use(params);
    const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);

    // Find the course details
    const course = trendingPrograms.find((p) => p.slug === slug);

    if (!course) {
        return notFound();
    }

    return (
        <main className="min-h-screen bg-black pt-24 pb-20">
            {/* Brochure Modal */}
            <BrochureModal
                isOpen={isBrochureModalOpen}
                onClose={() => setIsBrochureModalOpen(false)}
                courseName={course.title}
            />

            {/* Back Button */}
            <div className="max-w-7xl mx-auto px-4 mb-8">
                <Link href="/training" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={20} className="mr-2" />
                    Back to Training
                </Link>
            </div>

            {/* Hero Section */}
            <section className="text-center px-4 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <div
                        className="w-20 h-20 mx-auto bg-gray-900 border-2 rounded-2xl flex items-center justify-center mb-8 shadow-lg"
                        style={{ borderColor: `${course.color}50`, color: course.color, boxShadow: `0 10px 15px -3px ${course.color}30` }}
                    >
                        {course.icon}
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                        {course.title}
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        {course.description}
                    </p>

                    <Button
                        size="lg"
                        onClick={() => setIsBrochureModalOpen(true)}
                        leftIcon={<Download size={20} />}
                        className="animate-bounce"
                    >
                        Download Brochure
                    </Button>
                </motion.div>
            </section>

            {/* Key Highlights */}
            <section className="max-w-7xl mx-auto px-4 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Key <span className="text-gray-500">Highlights</span></h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-gray-900 border border-gray-800 p-8 rounded-2xl hover:bg-gray-800 transition-colors flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 bg-[#ED9529]/10 rounded-2xl flex items-center justify-center text-[#ED9529] mb-6 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Pricing Plans */}
            <section className="max-w-7xl mx-auto px-4 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Pricing <span className="gradient-text">Plans</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {pricingPlans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative rounded-2xl overflow-hidden border ${plan.popular ? 'border-[#ED9529] shadow-2xl shadow-orange-500/20 bg-gray-900' : 'border-gray-800 bg-black'} flex flex-col`}
                        >
                            {plan.popular && (
                                <div className="bg-[#ED9529] text-white text-center py-2 text-sm font-bold uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <div className="p-8 flex-grow">
                                <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                                <div className="text-sm text-gray-400 mb-6">{plan.duration}</div>

                                <div className="flex items-end gap-3 mb-2">
                                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                                    <span className="text-xl text-gray-500 line-through mb-1">{plan.originalPrice}</span>
                                </div>
                                <div className="text-sm text-[#ED9529] font-medium mb-8">
                                    which costs {plan.perMonth}
                                </div>

                                <div className="space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                            <CheckCircle size={16} className={`shrink-0 mt-0.5 ${plan.popular ? 'text-[#ED9529]' : 'text-gray-500'}`} />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 pt-0 mt-auto">
                                <Button
                                    className="w-full"
                                    variant={plan.popular ? "primary" : "outline"}
                                    onClick={() => setIsBrochureModalOpen(true)}
                                >
                                    Get Started
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="max-w-3xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Frequently Asked <span className="text-gray-500">Questions</span></h2>
                </div>
                <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} item={faq} />
                    ))}
                </div>
            </section>
        </main>
    );
}

const FAQItem = ({ item }: { item: { question: string, answer: string } }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-800 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-[#ED9529] transition-colors"
            >
                <span className="text-lg font-medium text-white">{item.question}</span>
                {isOpen ? <ChevronUp className="text-[#ED9529]" /> : <ChevronDown className="text-gray-500" />}
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
            >
                <p className="text-gray-400 pb-6 leading-relaxed">
                    {item.answer}
                </p>
            </motion.div>
        </div>
    );
};
