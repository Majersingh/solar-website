"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ServiceCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    delay?: number;
}

/**
 * Professional service card with proper spacing and hover effects
 */
export default function ServiceCard({
    icon,
    title,
    description,
    delay = 0,
}: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col"
        >
            <motion.div
                className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
            >
                <div className="text-white text-3xl">{icon}</div>
            </motion.div>

            <h3 className="text-xl font-bold text-dark-800 mb-4">{title}</h3>
            <p className="text-dark-600 leading-relaxed flex-grow">{description}</p>

            <div className="mt-6 flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all">
                <span>Learn more</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
        </motion.div>
    );
}
