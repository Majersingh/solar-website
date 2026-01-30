"use client";

import { motion } from "framer-motion";

interface TestimonialCardProps {
    name: string;
    role: string;
    company?: string;
    rating: number;
    testimonial: string;
    delay?: number;
}

/**
 * Professional testimonial card with enhanced design
 */
export default function TestimonialCard({
    name,
    role,
    company,
    rating,
    testimonial,
    delay = 0,
}: TestimonialCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full flex flex-col"
        >
            {/* Quote Icon */}
            <div className="text-primary-500 mb-4">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
            </div>

            {/* Star Rating */}
            <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                    <svg
                        key={i}
                        className={`w-5 h-5 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-dark-700 mb-8 flex-grow leading-relaxed text-base">
                "{testimonial}"
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg">
                    {name.charAt(0)}
                </div>
                <div>
                    <p className="font-bold text-dark-800 text-base">{name}</p>
                    <p className="text-sm text-dark-500">
                        {role}
                        {company && ` • ${company}`}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
