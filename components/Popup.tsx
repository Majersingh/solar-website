"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import CTAButton from "./CTAButton";

/**
 * Professional entry popup with better design and timing
 */
export default function Popup() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // const popupShown = sessionStorage.getItem("popupShown");

        // if ('!popupShown') {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 5000);

        return () => clearTimeout(timer);
        // }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        // sessionStorage.setItem("popupShown", "true");
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
                    />

                    {/* Popup Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-lg"
                    >
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
                            {/* Decorative gradient */}
                            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500" />

                            {/* Close Button */}
                            <button
                                onClick={handleClose}
                                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
                                aria-label="Close popup"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>

                            {/* Icon */}
                            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                                <svg
                                    className="w-10 h-10 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                            </div>

                            {/* Content */}
                            <h3 className="text-center text-dark-800 mb-4 text-2xl font-bold">
                                Ready to Save on Electricity?
                            </h3>
                            <p className="text-center text-dark-600 mb-8 leading-relaxed">
                                Get a <span className="font-bold text-primary-600">FREE consultation</span> from our solar experts and discover how much you can save with clean energy!
                            </p>

                            {/* Benefits */}
                            <div className="space-y-3 mb-8">
                                {[
                                    "Reduce bills by up to 90%",
                                    "Government subsidies available",
                                    "25+ years warranty",
                                ].map((benefit, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <svg className="w-5 h-5 text-secondary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span className="text-dark-700">{benefit}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <CTAButton
                                text="Chat with Solar Expert"
                                message="Hi, I saw your popup and I'm interested in reducing my electricity bills with solar energy. Can you help me?"
                                className="w-full justify-center"
                                size="large"
                            />

                            {/* Additional Info */}
                            <p className="text-xs text-center text-dark-500 mt-6">
                                ⚡ Join 500+ happy customers across India
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
