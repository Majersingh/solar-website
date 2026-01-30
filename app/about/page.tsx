import AnimatedSection from "@/components/AnimatedSection";
import CTAButton from "@/components/CTAButton";
import { companyConfig } from "@/config/company";

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-primary-50 to-white">
                <div className="container-custom text-center">
                    <AnimatedSection>
                        <h1 className="text-dark-800 mb-6">About {companyConfig.brandName}</h1>
                        <p className="text-lg md:text-xl text-dark-600 max-w-3xl mx-auto">
                            Leading the renewable energy revolution in India with innovative
                            solar and wind power solutions
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* About Company Section */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection>
                            <h2 className="text-dark-800 mb-6">Who We Are</h2>
                            <div className="space-y-4 text-dark-600">
                                <p>
                                    <strong className="text-dark-800">
                                        {companyConfig.brandName}
                                    </strong>{" "}
                                    is a pioneering renewable energy company established in{" "}
                                    {companyConfig.yearEstablished}, dedicated to providing
                                    comprehensive solar and wind energy solutions across India.
                                </p>
                                <p>
                                    With over {companyConfig.experience} in the renewable energy
                                    sector, we have successfully delivered hundreds of projects
                                    ranging from residential rooftop solar installations to large
                                    commercial and industrial power plants.
                                </p>
                                <p>
                                    Our mission is to make clean, sustainable energy accessible and
                                    affordable for everyone while contributing to India's renewable
                                    energy goals and reducing carbon emissions.
                                </p>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 md:p-12 text-white">
                                <h3 className="text-white mb-6">Our Achievements</h3>
                                <div className="space-y-6">
                                    {[
                                        { value: "500+", label: "Projects Completed" },
                                        { value: "50 MW+", label: "Total Capacity Installed" },
                                        { value: "100%", label: "Client Satisfaction Rate" },
                                        { value: "25+", label: "States Covered" },
                                    ].map((achievement, index) => (
                                        <div key={index} className="flex items-center gap-4">
                                            <div className="text-3xl md:text-4xl font-bold">
                                                {achievement.value}
                                            </div>
                                            <div className="text-sm opacity-90">{achievement.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Strengths Section */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="container-custom">
                    <AnimatedSection className="text-center mb-12 md:mb-16">
                        <h2 className="text-dark-800 mb-4">Our Strengths</h2>
                        <p className="text-dark-600 max-w-2xl mx-auto">
                            What sets us apart in the renewable energy industry
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {[
                            {
                                icon: "🎓",
                                title: "Expert Team",
                                description:
                                    "Highly qualified engineers and technicians with extensive experience in renewable energy systems",
                            },
                            {
                                icon: "🔬",
                                title: "Technical Excellence",
                                description:
                                    "Advanced design tools and engineering capabilities for optimal system performance",
                            },
                            {
                                icon: "🏅",
                                title: "Quality Assurance",
                                description:
                                    "Rigorous quality control processes and use of premium components from trusted brands",
                            },
                            {
                                icon: "💼",
                                title: "Project Management",
                                description:
                                    "Systematic approach to project execution ensuring timely delivery and budget compliance",
                            },
                            {
                                icon: "🤝",
                                title: "Customer Focus",
                                description:
                                    "Dedicated support team providing personalized service and long-term relationships",
                            },
                            {
                                icon: "🌍",
                                title: "Sustainability Commitment",
                                description:
                                    "Contributing to environmental conservation and India's clean energy transition",
                            },
                        ].map((strength, index) => (
                            <AnimatedSection key={index} delay={index * 0.1}>
                                <div className="bg-white rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition-shadow h-full">
                                    <div className="text-4xl mb-4">{strength.icon}</div>
                                    <h3 className="text-dark-800 mb-3">{strength.title}</h3>
                                    <p className="text-dark-600 text-sm">{strength.description}</p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision & Mission Section */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                        <AnimatedSection>
                            <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl p-8 md:p-12 text-white h-full">
                                <div className="text-5xl mb-6">🎯</div>
                                <h2 className="text-white mb-6">Our Vision</h2>
                                <p className="text-lg opacity-90">
                                    To be India's most trusted and innovative renewable energy
                                    solutions provider, empowering every home and business to
                                    harness clean energy and contribute to a sustainable future.
                                </p>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 md:p-12 text-white h-full">
                                <div className="text-5xl mb-6">🚀</div>
                                <h2 className="text-white mb-6">Our Mission</h2>
                                <p className="text-lg opacity-90">
                                    To deliver world-class renewable energy solutions through
                                    cutting-edge technology, exceptional service, and unwavering
                                    commitment to quality, making clean energy accessible and
                                    affordable for all.
                                </p>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-dark-800 to-dark-900 text-white">
                <div className="container-custom">
                    <AnimatedSection className="text-center mb-12 md:mb-16">
                        <h2 className="mb-4">Our Core Values</h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {[
                            {
                                icon: "💎",
                                title: "Integrity",
                                description: "Honest and transparent in all our dealings",
                            },
                            {
                                icon: "🌟",
                                title: "Excellence",
                                description: "Committed to delivering the highest quality",
                            },
                            {
                                icon: "💡",
                                title: "Innovation",
                                description: "Embracing new technologies and solutions",
                            },
                            {
                                icon: "🌱",
                                title: "Sustainability",
                                description: "Protecting our planet for future generations",
                            },
                        ].map((value, index) => (
                            <AnimatedSection key={index} delay={index * 0.1}>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/20 text-center hover:bg-white/15 transition-all">
                                    <div className="text-5xl mb-4">{value.icon}</div>
                                    <h3 className="text-white mb-3">{value.title}</h3>
                                    <p className="text-gray-300 text-sm">{value.description}</p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
                <div className="container-custom text-center">
                    <AnimatedSection>
                        <h2 className="mb-6">Partner With Us</h2>
                        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                            Join us in building a cleaner, greener future with sustainable
                            renewable energy solutions.
                        </p>
                        <CTAButton
                            text="Get in Touch"
                            variant="secondary"
                            message="Hi, I'd like to learn more about partnering with Microhard Technologies for renewable energy solutions."
                        />
                    </AnimatedSection>
                </div>
            </section>
        </>
    );
}
