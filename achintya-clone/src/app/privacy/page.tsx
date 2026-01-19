"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-black pt-24 pb-20">
            <section className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={fadeInUp}
                    className="space-y-12"
                >
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Privacy <span className="gradient-text">Policy</span></h1>
                        <p className="text-gray-400 text-lg">
                            We value your trust and are committed to protecting your personal information.
                        </p>
                    </div>

                    <div className="prose prose-invert max-w-none text-gray-300 space-y-8">
                        {/* Introduction */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
                            <p className="mb-4">
                                Protecting your private information is our priority. This Statement of Privacy applies to the Site and Achintya and governs data collection and usage. For the purposes of this Privacy Policy, unless otherwise noted, all references to Achintya include the Site and Achintya. The Achintya website is a Technical Interview Preparation, training and web application development site. By using the Achintya website, you consent to the data practices described in this statement.
                            </p>
                            <p>
                                Please read this Privacy Policy carefully. By using and accessing any of the Services, you agree to the collection, use, and disclosure of your information as described in this Privacy Policy. If you do not agree to this Privacy Policy, please do not use or access any of the Services.
                            </p>
                        </section>

                        {/* Collection of your Personal Information */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Collection of your Personal Information</h2>
                            <p>
                                If you purchase Achintya's products and services, we collect billing and credit/debit card information. This information is used to complete the purchase transaction. Achintya encourages you to review the privacy statements of websites you choose to link to from Achintya so that you can understand how those websites collect, use and share your information. Achintya is not responsible for the privacy statements or other content on websites outside of the Achintya website.
                            </p>
                        </section>

                        {/* Use of your Personal Information */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Use of your Personal Information</h2>
                            <p>
                                Achintya collects and uses your personal information to operate its website(s) and deliver the services you have requested. Achintya may also use your personally identifiable information to inform you of other products Achintya. Achintya may also contact you via surveys to conduct research about your opinion of current services or of potential new services that may be offered. Achintya does not sell, rent or lease its customer lists to third parties. Achintya may share data with trusted parties to help perform statistical analysis, send you email or postal mail, provide customer support, or arrange for deliveries. All such third parties are prohibited from using your personal information except to provide these services to Achintya, and they are required to maintain the confidentiality of your information. Achintya will disclose your personal information, without notice, only if required to do so by law or in the good faith belief that such action is necessary to: (a) conform to the edicts of the law or comply with legal process served on Achintya; (b) protect and defend the rights or property of Achintya; and, (c) act under exigent circumstances to protect the personal safety of users of Achintya, or the public.
                            </p>
                        </section>

                        {/* Automatically Collected Information */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Automatically Collected Information</h2>
                            <p>
                                Information about your computer hardware and software may be automatically collected by Achintya. This information can include: your IP address, browser type, domain names, access times and referring website addresses. This information is used for the operation of the service, to maintain quality of the service, and to provide general statistics regarding use of the Achintya website.
                            </p>
                        </section>
                    </div>
                </motion.div>
            </section>
        </main>
    );
}
