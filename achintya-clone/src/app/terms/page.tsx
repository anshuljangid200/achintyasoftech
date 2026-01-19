"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-white pt-24 pb-20">
            <section className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={fadeInUp}
                    className="space-y-12"
                >
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Terms and <span className="gradient-text">Conditions</span></h1>
                        <p className="text-gray-600 text-lg font-medium">
                            Learn more about how Achintya collects and uses data and your rights as an Achintya’s user.
                        </p>
                    </div>

                    <div className="prose prose-slate max-w-none text-gray-600 space-y-8 font-medium leading-relaxed">
                        {/* OVERVIEW */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 mb-4">OVERVIEW</h2>
                            <p>
                                This website is operated by Achintya Softech Private Limited formerly Achintya Softech Hub and IT Solutions Private Limited. Throughout the site, the terms “we”, “us”, “our” and "Achintya" refer to Achintya Softech Private Limited. Achintya Softech Private Limited offers this website, including all information, tools and Services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
                            </p>
                        </section>

                        {/* Introduction */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 mb-4">Introduction</h2>
                            <p className="mb-4">
                                Protecting your private information is our priority. This Statement of Privacy applies to the Site and Achintya and governs data collection and usage. For the purposes of this Privacy Policy, unless otherwise noted, all references to Achintya include the Site and Achintya. The Achintya website is a Technical Interview Preparation, training and web application development site. By using the Achintya website, you consent to the data practices described in this statement.
                            </p>
                            <p>
                                Please read this Privacy Policy carefully. By using and accessing any of the Services, you agree to the collection, use, and disclosure of your information as described in this Privacy Policy. If you do not agree to this Privacy Policy, please do not use or access any of the Services.
                            </p>
                        </section>

                        {/* Collection of your Personal Information */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 mb-4">Collection of your Personal Information</h2>
                            <p>
                                If you purchase Achintya's products and services, we collect billing and credit/debit card information. This information is used to complete the purchase transaction. Achintya encourages you to review the privacy statements of websites you choose to link to from Achintya so that you can understand how those websites collect, use and share your information. Achintya is not responsible for the privacy statements or other content on websites outside of the Achintya website.
                            </p>
                        </section>

                        {/* Use of your Personal Information */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 mb-4">Use of your Personal Information</h2>
                            <p>
                                Achintya collects and uses your personal information to operate its website(s) and deliver the services you have requested. Achintya may also use your personally identifiable information to inform you of other products Achintya. Achintya may also contact you via surveys to conduct research about your opinion of current services or of potential new services that may be offered. Achintya does not sell, rent or lease its customer lists to third parties. Achintya may share data with trusted parties to help perform statistical analysis, send you email or postal mail, provide customer support, or arrange for deliveries. All such third parties are prohibited from using your personal information except to provide these services to Achintya, and they are required to maintain the confidentiality of your information. Achintya will disclose your personal information, without notice, only if required to do so by law or in the good faith belief that such action is necessary to: (a) conform to the edicts of the law or comply with legal process served on Achintya; (b) protect and defend the rights or property of Achintya; and, (c) act under exigent circumstances to protect the personal safety of users of Achintya, or the public.
                            </p>
                        </section>

                        {/* Automatically Collected Information */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 mb-4">Automatically Collected Information</h2>
                            <p>
                                Information about your computer hardware and software may be automatically collected by Achintya. This information can include: your IP address, browser type, domain names, access times and referring website addresses. This information is used for the operation of the service, to maintain quality of the service, and to provide general statistics regarding use of the Achintya website.
                            </p>
                        </section>

                        {/* Rights and Obligations relating to the Content */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 mb-4">Rights and Obligations relating to the Content</h2>
                            <p className="mb-4">You are prohibited from:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Violating or attempting to violate the integrity or security of the Platform or any content therein;</li>
                                <li>Transmitting any information (including messages and hyperlinks) on or through the Platform that is disruptive or competitive to the provision of our Services;</li>
                                <li>Reproducing, duplicating, copying, selling, reselling or exploiting for any commercial purpose any Achintya’s Content or any portion thereof, other than as expressly allowed under this Terms of Service;</li>
                                <li>Using the Achintya’s Marks in connection with, or to transmit, any unsolicited communications or emails or for any other unauthorised purpose;</li>
                                <li>Intentionally submitting on the Platform any incomplete, false or inaccurate information;</li>
                                <li>Using any engine, software, tool, agent or other device or mechanism (such as spiders, robots etc.) to navigate or search the Platform;</li>
                                <li>Attempting to decipher, decompile, disassemble, alter, modify or reverse engineer any part of the Platform;</li>
                                <li>Copying or duplicating in any manner any of the Achintya Content or other information available from the Platform;</li>
                                <li>Posting or transmitting, or cause to be posted or transmitted, any communication or solicitation or other “phishing”, “pharming” or “whaling” message designed or intended to obtain password, account, personal information, or confidential information from any other User or any other third party whatsoever;</li>
                                <li>Using or launching any automated system, including without limitation, “robots,” “spiders,” or “offline readers,” that accesses the Platform in a manner that sends more request messages to Achintya’s servers in a given period of time than a human can reasonably produce in the same period by using a conventional on-line web browser;</li>
                                <li>Circumventing or disabling any digital rights management, usage rules, or other security features of the Platform; or allowing any third party to access the Platform through your account unless Achintya specifically allows you to do so.</li>
                                <li>You shall not host, display, upload, modify, publish, transmit, update or share any information/content that: belongs to another person and to which the User does not have any right;</li>
                            </ul>
                        </section>

                        {/* Payment */}
                        {/* Payment - Highlighted */}
                        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-8 shadow-xl shadow-orange-500/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-[#ED9529] text-white text-xs font-black px-4 py-1.5 rounded-bl-xl shadow-lg">
                                IMPORTANT
                            </div>
                            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                                Payment
                            </h2>
                            <p className="text-gray-600 font-medium leading-relaxed">
                                Unless otherwise expressly agreed in writing by Achintya, full payment for enrolment and participation in a Program is required at the time of registration. To make payment for any Program or to purchase any services or products offered by Achintya through the Platform, you must have internet access and a current valid accepted payment method as indicated on the Platform (“Payment Method”). Achintya does not store any of your credit card/debit Card information or such other information restricted by the Reserve Bank of India (RBI) for processing payment and has partnered with payment gateways for the payment towards the services.
                            </p>
                        </section>
                    </div>
                </motion.div>
            </section>
        </main>
    );
}
