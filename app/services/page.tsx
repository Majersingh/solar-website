import AnimatedSection from "@/components/AnimatedSection";
import CTAButton from "@/components/CTAButton";

export default function ServicesPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-secondary-50 to-white">
                <div className="container-custom text-center">
                    <AnimatedSection>
                        <h1 className="text-dark-800 mb-6">Our Services</h1>
                        <p className="text-lg md:text-xl text-dark-600 max-w-3xl mx-auto">
                            Comprehensive renewable energy solutions tailored to your needs
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Solar On-Grid Systems */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection>
                            <div className="text-6xl mb-6">☀️</div>
                            <h2 className="text-dark-800 mb-6">Solar On-Grid Systems</h2>
                            <p className="text-dark-600 mb-6">
                                Connect your solar power system directly to the electricity grid
                                and enjoy significant savings on your electricity bills through
                                net metering. Excess energy generated is fed back to the grid,
                                earning you credits.
                            </p>

                            <h3 className="text-dark-800 mb-4">Features & Benefits</h3>
                            <ul className="space-y-3 mb-6">
                                {[
                                    "Reduce electricity bills by up to 90%",
                                    "Net metering facility for excess power",
                                    "Low maintenance requirements",
                                    "25+ years system lifespan",
                                    "Government subsidies available",
                                    "Quick ROI (3-5 years typically)",
                                ].map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <svg
                                            className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-0.5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        <span className="text-dark-600">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="text-dark-800 mb-4">Suitable For</h3>
                            <p className="text-dark-600 mb-6">
                                Residential homes, commercial buildings, industries, hospitals,
                                educational institutions, and any facility with stable grid
                                connectivity.
                            </p>

                            <CTAButton text="Get On-Grid Quote" />
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 md:p-12">
                                <h3 className="text-dark-800 mb-6">System Components</h3>
                                <div className="space-y-4">
                                    {[
                                        {
                                            name: "Solar Panels",
                                            desc: "High-efficiency monocrystalline or polycrystalline modules",
                                        },
                                        {
                                            name: "Grid-Tie Inverter",
                                            desc: "Converts DC to AC and synchronizes with grid",
                                        },
                                        {
                                            name: "Mounting Structure",
                                            desc: "Durable aluminum or galvanized steel frames",
                                        },
                                        {
                                            name: "Net Meter",
                                            desc: "Bi-directional meter for tracking energy flow",
                                        },
                                        {
                                            name: "Protection Devices",
                                            desc: "MCBs, surge protection, earthing system",
                                        },
                                    ].map((component, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-lg p-4 shadow-sm"
                                        >
                                            <h4 className="font-semibold text-dark-800 mb-1">
                                                {component.name}
                                            </h4>
                                            <p className="text-sm text-dark-600">{component.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Solar Off-Grid Systems */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection delay={0.2} className="order-2 lg:order-1">
                            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 md:p-12 text-white">
                                <h3 className="text-white mb-6">Key Advantages</h3>
                                <div className="space-y-4">
                                    {[
                                        "Complete energy independence",
                                        "Reliable power in remote areas",
                                        "No dependency on grid availability",
                                        "Backup power during outages",
                                        "Scalable battery capacity",
                                        "Ideal for off-grid locations",
                                    ].map((advantage, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <svg
                                                className="w-6 h-6 flex-shrink-0 mt-0.5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                            </svg>
                                            <span className="opacity-90">{advantage}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection className="order-1 lg:order-2">
                            <div className="text-6xl mb-6">🔋</div>
                            <h2 className="text-dark-800 mb-6">Solar Off-Grid Systems</h2>
                            <p className="text-dark-600 mb-6">
                                Achieve complete energy independence with our off-grid solar
                                solutions. These systems store energy in batteries, providing
                                reliable power 24/7 without any connection to the electricity
                                grid.
                            </p>

                            <h3 className="text-dark-800 mb-4">Perfect For</h3>
                            <ul className="space-y-3 mb-6">
                                {[
                                    "Remote locations without grid access",
                                    "Rural areas with unreliable power supply",
                                    "Telecom towers and base stations",
                                    "Agricultural farms and pump sets",
                                    "Mountain resorts and eco-lodges",
                                    "Emergency backup power systems",
                                ].map((use, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <svg
                                            className="w-6 h-6 text-primary-500 flex-shrink-0 mt-0.5"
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
                                        <span className="text-dark-600">{use}</span>
                                    </li>
                                ))}
                            </ul>

                            <CTAButton text="Get Off-Grid Quote" />
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Hybrid Solar Systems */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection>
                            <div className="text-6xl mb-6">⚡</div>
                            <h2 className="text-dark-800 mb-6">Hybrid Solar Power Solutions</h2>
                            <p className="text-dark-600 mb-6">
                                Get the best of both worlds with hybrid solar systems that
                                combine grid connectivity with battery backup. Enjoy
                                uninterrupted power supply while maximizing your savings.
                            </p>

                            <h3 className="text-dark-800 mb-4">How It Works</h3>
                            <div className="space-y-4 mb-6">
                                {[
                                    {
                                        step: "1",
                                        desc: "Solar panels generate electricity during the day",
                                    },
                                    {
                                        step: "2",
                                        desc: "Powers your loads and charges batteries simultaneously",
                                    },
                                    {
                                        step: "3",
                                        desc: "Excess power is exported to the grid for credits",
                                    },
                                    {
                                        step: "4",
                                        desc: "During outages, batteries provide backup power",
                                    },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                                            {item.step}
                                        </div>
                                        <p className="text-dark-600 mt-1">{item.desc}</p>
                                    </div>
                                ))}
                            </div>

                            <CTAButton text="Get Hybrid Quote" />
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <div className="bg-gradient-to-br from-secondary-50 to-primary-50 rounded-2xl p-8 md:p-12">
                                <h3 className="text-dark-800 mb-6">Benefits</h3>
                                <div className="space-y-4">
                                    {[
                                        {
                                            icon: "💰",
                                            title: "Maximum Savings",
                                            desc: "Reduce bills with net metering and avoid diesel costs",
                                        },
                                        {
                                            icon: "🔌",
                                            title: "Uninterrupted Power",
                                            desc: "Battery backup ensures zero downtime",
                                        },
                                        {
                                            icon: "🎯",
                                            title: "Intelligent Control",
                                            desc: "Smart inverter optimizes power usage automatically",
                                        },
                                        {
                                            icon: "📈",
                                            title: "Future-Ready",
                                            desc: "Expandable system with modular design",
                                        },
                                    ].map((benefit, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-lg p-4 shadow-sm"
                                        >
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="text-2xl">{benefit.icon}</span>
                                                <h4 className="font-semibold text-dark-800">
                                                    {benefit.title}
                                                </h4>
                                            </div>
                                            <p className="text-sm text-dark-600">{benefit.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Small Wind Turbine Systems */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection delay={0.2} className="order-2 lg:order-1">
                            <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl p-8 md:p-12 text-white">
                                <h3 className="text-white mb-6">Applications</h3>
                                <div className="space-y-4">
                                    {[
                                        "Coastal areas with consistent wind",
                                        "Hilltop and elevated locations",
                                        "Agricultural and rural properties",
                                        "Hybrid systems with solar",
                                        "Remote telecom installations",
                                        "Water pumping applications",
                                    ].map((app, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-white"></div>
                                            <span className="opacity-90">{app}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection className="order-1 lg:order-2">
                            <div className="text-6xl mb-6">🌬️</div>
                            <h2 className="text-dark-800 mb-6">Small Wind Turbine Systems</h2>
                            <p className="text-dark-600 mb-6">
                                Harness the power of wind with our small wind turbine solutions.
                                Perfect for complementing solar systems or as standalone power
                                generation in windy locations.
                            </p>

                            <h3 className="text-dark-800 mb-4">Features</h3>
                            <ul className="space-y-3 mb-6">
                                {[
                                    "Capacity range: 1 kW to 10 kW",
                                    "Low cut-in wind speed (2.5 m/s)",
                                    "Durable and weather-resistant design",
                                    "24/7 power generation capability",
                                    "Minimal maintenance requirements",
                                    "Can be integrated with solar systems",
                                ].map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <svg
                                            className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-0.5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        <span className="text-dark-600">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <CTAButton text="Get Wind Turbine Quote" />
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Additional Services */}
            <section className="py-16 md:py-24 bg-gradient-to-br from-dark-800 to-dark-900 text-white">
                <div className="container-custom">
                    <AnimatedSection className="text-center mb-12 md:mb-16">
                        <h2 className="mb-4">Additional Services</h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Comprehensive support throughout your renewable energy journey
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
                        {[
                            {
                                icon: "📋",
                                title: "Site Survey",
                                desc: "Detailed assessment of your location and energy requirements",
                            },
                            {
                                icon: "✏️",
                                title: "System Design",
                                desc: "Custom engineering and optimal system configuration",
                            },
                            {
                                icon: "🔧",
                                title: "Installation",
                                desc: "Professional installation by certified technicians",
                            },
                            {
                                icon: "⚙️",
                                title: "O&M Services",
                                desc: "Regular maintenance and performance monitoring",
                            },
                            {
                                icon: "🛠️",
                                title: "Technical Support",
                                desc: "24/7 helpline and rapid response to issues",
                            },
                        ].map((service, index) => (
                            <AnimatedSection key={index} delay={index * 0.1}>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center hover:bg-white/15 transition-all h-full">
                                    <div className="text-4xl mb-4">{service.icon}</div>
                                    <h3 className="text-white mb-3 text-lg">{service.title}</h3>
                                    <p className="text-gray-300 text-sm">{service.desc}</p>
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
                        <h2 className="mb-6">Ready to Get Started?</h2>
                        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                            Let our experts design the perfect renewable energy solution for
                            your needs. Get a free consultation and quote today!
                        </p>
                        <CTAButton
                            text="Request Free Consultation"
                            variant="secondary"
                            message="Hi, I'm interested in your renewable energy services. Can you provide me with a free consultation and quote?"
                        />
                    </AnimatedSection>
                </div>
            </section>
        </>
    );
}
