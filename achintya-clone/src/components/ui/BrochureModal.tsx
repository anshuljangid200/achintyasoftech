"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";

interface BrochureModalProps {
    isOpen: boolean;
    onClose: () => void;
    courseName?: string;
}

export default function BrochureModal({ isOpen, onClose, courseName = "Course" }: BrochureModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                onClose();
                // Simulate download
                alert(`Brochure for ${courseName} downloaded successfully!`);
            }, 1000);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-md p-6 pointer-events-auto relative shadow-2xl shadow-orange-500/10">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="text-center mb-6">
                                <div className="w-12 h-12 bg-[#ED9529]/10 rounded-full flex items-center justify-center text-[#ED9529] mx-auto mb-4">
                                    <Download size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Download Brochure</h3>
                                <p className="text-gray-400 text-sm">
                                    Fill in your details to get the detailed curriculum for {courseName}.
                                </p>
                            </div>

                            {isSuccess ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-4">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                        >
                                            <Download size={32} />
                                        </motion.div>
                                    </div>
                                    <h4 className="text-white font-bold mb-2">Success!</h4>
                                    <p className="text-gray-400 text-sm">Your download should start automatically.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Name</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Enter your full name"
                                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-[#ED9529] transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Email</label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="Enter your email address"
                                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-[#ED9529] transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Mobile Number</label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Enter your mobile number"
                                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-[#ED9529] transition-colors"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full mt-2"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 size={18} className="animate-spin mr-2" />
                                                Processing...
                                            </>
                                        ) : (
                                            "Download Now"
                                        )}
                                    </Button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
