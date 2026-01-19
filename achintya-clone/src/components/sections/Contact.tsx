"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, Send, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Contact() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setLoading(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 5000);
    };

    return (
        <section id="contact" className="py-20 bg-gray-50/50">
            <div className="max-w-6xl mx-auto px-4">
                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-black mb-6">
                        Get In <span className="gradient-text">Touch</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-gray-600 max-w-2xl mx-auto font-medium">
                        Have a project in mind or just want to say hi? I'd love to hear from you.
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-black text-gray-900 mb-6">Contact Information</h3>
                        <p className="text-gray-600 mb-8 leading-relaxed font-medium">
                            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 text-gray-700">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#ED9529] shrink-0 shadow-sm border border-gray-100">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email Us</p>
                                    <a href="mailto:info@achintyasoftech.com" className="font-medium hover:text-[#ED9529] transition-colors">info@achintyasoftech.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 text-gray-700">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#ED9529] shrink-0 shadow-sm border border-gray-100">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Call Us</p>
                                    <a href="tel:+919057900422" className="font-medium hover:text-[#ED9529] transition-colors">+91 9057900422</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 text-gray-700">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#ED9529] shrink-0 shadow-sm border border-gray-100">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Visit Us</p>
                                    <p className="font-medium text-sm leading-relaxed">
                                        171 - Ground Floor, Gangasagar Scheme, Opposite Shri Ganpati Mandir, Vaishali Nagar, Jaipur, Rajasthan, India - 302021
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 text-gray-700">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#ED9529] shrink-0 shadow-sm border border-gray-100">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Registered Address</p>
                                    <p className="font-medium text-sm leading-relaxed">
                                        Plot Number 42, Sunder Nagar Extn, Panchayawala, Vaishali Nagar, Jaipur, Rajasthan, India - 302034
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h4 className="text-gray-900 font-bold mb-4">Follow Me</h4>
                            <div className="flex gap-4">
                                {[Github, Linkedin, Twitter].map((Icon, i) => (
                                    <a
                                        key={i}
                                        href="#"
                                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-500 hover:bg-[#ED9529] hover:text-white transition-all hover:scale-110 shadow-sm border border-gray-100"
                                    >
                                        <Icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white border border-gray-100 rounded-3xl p-8 shadow-2xl shadow-orange-500/5"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 outline-none focus:border-[#ED9529] focus:bg-white transition-all font-medium"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 outline-none focus:border-[#ED9529] focus:bg-white transition-all font-medium"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 outline-none focus:border-[#ED9529] focus:bg-white transition-all font-medium"
                                    placeholder="Project Inquiry"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    required
                                    rows={4}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 outline-none focus:border-[#ED9529] focus:bg-white transition-all resize-none font-medium"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={loading || success}
                                    className={`w-full py-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${success
                                        ? "bg-green-500 text-white"
                                        : "bg-gradient-to-r from-[#ED9529] to-[#C6C1EA] text-white hover:shadow-lg hover:shadow-orange-500/25"
                                        }`}
                                >
                                    {loading ? (
                                        <Loader2 className="animate-spin" />
                                    ) : success ? (
                                        "Message Sent!"
                                    ) : (
                                        <>
                                            Send Message <Send size={18} />
                                        </>
                                    )}
                                </button>
                            </div>

                            {success && (
                                <p className="text-green-400 text-sm text-center mt-2">
                                    Thanks for reaching out! I'll get back to you soon.
                                </p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
