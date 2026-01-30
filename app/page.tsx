import AnimatedSection from "@/components/AnimatedSection";
import CTAButton from "@/components/CTAButton";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import HeroCarousel from "@/components/HeroCarousel";
import { companyConfig } from "@/config/company";

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Carousel */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-20 pb-16">
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <AnimatedSection>
              <div className="text-left">
                <div className="inline-block px-4 py-2 bg-primary-100 rounded-full text-primary-700 font-semibold text-sm mb-6">
                  ⚡ India's Trusted Solar Partner
                </div>
                <h1 className="text-dark-800 mb-6">
                  {companyConfig.tagline}
                </h1>
                <p className="text-lg md:text-xl text-dark-600 mb-8 leading-relaxed">
                  Transform your energy consumption with our premium solar solutions.
                  Reduce bills by up to <span className="font-bold text-primary-600">90%</span> and
                  contribute to a greener planet.
                </p>

                {/* Key Benefits */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: "✓", text: "25+ Years Warranty" },
                    { icon: "✓", text: "Government Subsidies" },
                    { icon: "✓", text: "Free Site Survey" },
                    { icon: "✓", text: "24/7 Support" },
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-secondary-500 text-white flex items-center justify-center text-sm font-bold">
                        {benefit.icon}
                      </span>
                      <span className="text-dark-700 font-medium">{benefit.text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <CTAButton text="Get Free Consultation" size="large" />
                  <a
                    href="#services"
                    className="px-8 py-4 rounded-xl font-semibold border-2 border-primary-500 text-primary-600 hover:bg-primary-50 transition-all text-center"
                  >
                    Explore Services
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Right Carousel */}
            <AnimatedSection delay={0.2}>
              <HeroCarousel />
            </AnimatedSection>
          </div>

          {/* Stats */}
          <AnimatedSection delay={0.4} className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "10+", label: "Years Experience" },
                { value: "500+", label: "Projects Completed" },
                { value: "50MW+", label: "Capacity Installed" },
                { value: "100%", label: "Client Satisfaction" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-dark-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Overview Section */}
      <section id="services" className="py-20 md:py-28 bg-gray-50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-dark-800 mb-4">Our Renewable Energy Solutions</h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Comprehensive solar and wind energy systems tailored to your needs
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard
              icon="☀️"
              title="Solar On-Grid Systems"
              description="Connect to the grid and reduce electricity bills with net metering. Perfect for homes and businesses with stable grid connectivity."
              delay={0}
            />
            <ServiceCard
              icon="🔋"
              title="Solar Off-Grid Systems"
              description="Complete energy independence with battery storage. Ideal for remote locations and areas with unreliable power supply."
              delay={0.1}
            />
            <ServiceCard
              icon="⚡"
              title="Hybrid Solar Power"
              description="Best of both worlds - grid connection with battery backup. Ensures uninterrupted power supply during outages."
              delay={0.2}
            />
            <ServiceCard
              icon="🌬️"
              title="Small Wind Turbines"
              description="Harness wind energy for sustainable power generation. Complement your solar systems for 24/7 renewable energy."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Process Section - NEW */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-dark-800 mb-4">Our Simple 4-Step Process</h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              From consultation to installation, we make going solar easy
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Free Consultation",
                description: "Discuss your energy needs and get expert advice",
                icon: "💬",
              },
              {
                step: "02",
                title: "Site Survey",
                description: "Our team visits your location for assessment",
                icon: "📋",
              },
              {
                step: "03",
                title: "Custom Design",
                description: "We create a tailored solar solution for you",
                icon: "🎨",
              },
              {
                step: "04",
                title: "Installation",
                description: "Professional setup with quality components",
                icon: "🔧",
              },
            ].map((process, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="relative">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white h-full shadow-lg hover:shadow-2xl transition-all">
                    <div className="text-5xl mb-4">{process.icon}</div>
                    <div className="text-sm font-bold opacity-75 mb-2">STEP {process.step}</div>
                    <h3 className="text-xl font-bold mb-3 text-white">{process.title}</h3>
                    <p className="text-white/90 text-sm leading-relaxed">{process.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-300" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-dark-800 to-dark-900 text-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="mb-4">Why Choose Microhard Technologies</h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Your trusted partner for clean energy solutions
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🏆",
                title: "10+ Years Experience",
                description:
                  "Proven track record in delivering successful renewable energy projects",
              },
              {
                icon: "🇮🇳",
                title: "Pan-India Execution",
                description:
                  "Serving clients across all states with local expertise and support",
              },
              {
                icon: "🎯",
                title: "Customized Solutions",
                description:
                  "Tailored systems designed to meet your specific energy requirements",
              },
              {
                icon: "✅",
                title: "High Quality Components",
                description:
                  "Premium grade solar panels, inverters, and batteries from top brands",
              },
              {
                icon: "🔧",
                title: "End-to-End Management",
                description:
                  "From survey and design to installation and commissioning",
              },
              {
                icon: "💪",
                title: "Strong After-Sales Support",
                description:
                  "Comprehensive O&M services and 24/7 technical assistance",
              },
            ].map((feature, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all h-full">
                  <div className="text-5xl mb-6">{feature.icon}</div>
                  <h3 className="text-white mb-4 text-xl font-bold">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </AnimatedSection>
            ))}</div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-dark-800 mb-4">Industries We Serve</h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Powering diverse sectors with clean, sustainable energy
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: "🏠", name: "Residential" },
              { icon: "🏢", name: "Commercial" },
              { icon: "🏭", name: "Industrial" },
              { icon: "🏥", name: "Hospitals" },
              { icon: "📡", name: "Telecom" },
              { icon: "🌾", name: "Rural & Remote" },
            ].map((industry, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all text-center group">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{industry.icon}</div>
                  <h4 className="text-dark-800 font-semibold">
                    {industry.name}
                  </h4>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-dark-800 mb-4">What Our Clients Say</h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Trusted by hundreds of satisfied customers across India
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Rajesh Kumar"
              role="Homeowner"
              company="Mumbai"
              rating={5}
              testimonial="Microhard Technologies installed a 5kW solar system at my home. My electricity bills have reduced by 80%! The team was professional and the after-sales support is excellent."
              delay={0}
            />
            <TestimonialCard
              name="Priya Sharma"
              role="Business Owner"
              company="Delhi"
              rating={5}
              testimonial="We installed a 50kW on-grid system for our manufacturing unit. The ROI has been fantastic and the system runs flawlessly. Highly recommend their services!"
              delay={0.1}
            />
            <TestimonialCard
              name="Dr. Anil Verma"
              role="Hospital Administrator"
              company="Bangalore"
              rating={5}
              testimonial="Our hospital needed a reliable hybrid system for uninterrupted power. Microhard delivered beyond expectations with quality components and expert installation."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-primary-500 to-primary-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container-custom text-center relative z-10">
          <AnimatedSection>
            <h2 className="mb-6">Ready to Switch to Clean Energy?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto opacity-95 leading-relaxed">
              Join thousands of satisfied customers who have reduced their
              electricity bills and carbon footprint with our solar solutions.
            </p>
            <CTAButton
              text="Get Your Free Quote Today"
              variant="secondary"
              size="large"
              message="Hi, I'm interested in getting a free quote for a solar energy system. Can you help me?"
            />
            <p className="mt-6 text-sm opacity-90">
              ⚡ No obligation • Free consultation • Quick response
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
