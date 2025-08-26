import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  Zap,
  Target,
  CheckCircle,
  Layers,
  Settings,
  Rocket,
  Eye,
  Lightbulb,
  TrendingUp,
  BarChart3,
  Play,
  Palette,
  Code,
  Monitor,
  Smartphone,
  Users,
  ShoppingBag,
  TestTube,
} from "lucide-react";
import { serviceDetails } from "../data/services";

const ServicesPage: React.FC = () => {
  const getIconForService = (serviceId: string) => {
    const iconMap: { [key: string]: any } = {
      "custom-software-development": Code,
      "web-development": Monitor,
      "mobile-app-design-development": Smartphone,
      "ui-ux-design": Palette,
      "software-consultancy": Users,
      "ecommerce-development": ShoppingBag,
      "quality-assurance-testing": TestTube,
    };
    return iconMap[serviceId] || Code;
  };

  const getColorForService = (serviceId: string) => {
    const colorMap: { [key: string]: string } = {
      "custom-software-development": "text-cyan-300",
      "web-development": "text-emerald-300",
      "mobile-app-design-development": "text-violet-300",
      "ui-ux-design": "text-fuchsia-300",
      "software-consultancy": "text-blue-300",
      "ecommerce-development": "text-pink-300",
      "quality-assurance-testing": "text-amber-300",
    };
    return colorMap[serviceId] || "text-cyan-300";
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      {/* Back to Home Button */}
      <div className="absolute top-8 left-8 z-50">
        <button
          onClick={() => (window as any).navigateTo?.("main")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 text-white font-medium hover:bg-white/10 transition backdrop-blur"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back to Home
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-violet-500/5 to-emerald-400/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-emerald-100 bg-clip-text text-transparent">
            Comprehensive Digital Solutions
            <br />
            for Every Business Journey
          </h1>
          <p className="mt-6 text-xl sm:text-2xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            Explore our range of services—from strategy and design to
            development, deployment, and ongoing support. At Hawi, we're
            committed to elevating your business with innovation, security, and
            customized solutions.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {serviceDetails.map((service, index) => {
              const IconComponent = getIconForService(service.id);
              const serviceColor = getColorForService(service.id);

              return (
                <div key={service.id} className="relative">
                  {/* Service Header */}
                  <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/5 border border-white/10 mb-6">
                      <IconComponent
                        className={`w-10 h-10 ${serviceColor}`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                      {service.title}
                    </h2>
                    <p className="text-xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
                      {service.overview}
                    </p>
                  </div>

                  {/* Service Content */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column - Benefits/Features */}
                    <div className="space-y-8">
                      {service.benefits && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Shield
                              className="w-6 h-6 text-emerald-300"
                              strokeWidth={1.5}
                            />
                            Benefits You Gain
                          </h3>
                          <div className="space-y-4">
                            {service.benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <CheckCircle
                                  className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0"
                                  strokeWidth={1.5}
                                />
                                <p className="text-zinc-300">{benefit}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.features && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Zap
                              className="w-6 h-6 text-cyan-300"
                              strokeWidth={1.5}
                            />
                            Key Features
                          </h3>
                          <div className="space-y-4">
                            {service.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <CheckCircle
                                  className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                                  strokeWidth={1.5}
                                />
                                <p className="text-zinc-300">{feature}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.platforms && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Layers
                              className="w-6 h-6 text-violet-300"
                              strokeWidth={1.5}
                            />
                            Platform Expertise
                          </h3>
                          <div className="space-y-4">
                            {service.platforms.map((platform, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <CheckCircle
                                  className="w-5 h-5 text-violet-400 mt-0.5 flex-shrink-0"
                                  strokeWidth={1.5}
                                />
                                <p className="text-zinc-300">{platform}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.whyChoose &&
                        Array.isArray(service.whyChoose) && (
                          <div>
                            <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                              <Target
                                className="w-6 h-6 text-blue-300"
                                strokeWidth={1.5}
                              />
                              Why Choose This Approach?
                            </h3>
                            <div className="space-y-4">
                              {service.whyChoose.map((reason, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-3"
                                >
                                  <CheckCircle
                                    className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0"
                                    strokeWidth={1.5}
                                  />
                                  <p className="text-zinc-300">{reason}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      {service.strengths && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <TrendingUp
                              className="w-6 h-6 text-pink-300"
                              strokeWidth={1.5}
                            />
                            Our Strengths
                          </h3>
                          <div className="space-y-4">
                            {service.strengths.map((strength, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <CheckCircle
                                  className="w-5 h-5 text-pink-400 mt-0.5 flex-shrink-0"
                                  strokeWidth={1.5}
                                />
                                <p className="text-zinc-300">{strength}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.impact && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <BarChart3
                              className="w-6 h-6 text-emerald-300"
                              strokeWidth={1.5}
                            />
                            Business Impact
                          </h3>
                          <div className="space-y-4">
                            {service.impact.map((impact, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <CheckCircle
                                  className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0"
                                  strokeWidth={1.5}
                                />
                                <p className="text-zinc-300">{impact}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.whyChoose &&
                        typeof service.whyChoose === "string" && (
                          <div>
                            <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                              <Lightbulb
                                className="w-6 h-6 text-blue-300"
                                strokeWidth={1.5}
                              />
                              Why Choose Us
                            </h3>
                            <p className="text-zinc-300 leading-relaxed">
                              {service.whyChoose}
                            </p>
                          </div>
                        )}
                    </div>

                    {/* Right Column - Process/Workflow */}
                    <div className="space-y-8">
                      {service.process && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Settings
                              className="w-6 h-6 text-cyan-300"
                              strokeWidth={1.5}
                            />
                            Our Process
                          </h3>
                          <div className="space-y-4">
                            {service.process.map((step, idx) => (
                              <div key={idx} className="flex items-start gap-4">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                  {step.step}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-white mb-1">
                                    {step.title}
                                  </h4>
                                  <p className="text-zinc-400 text-sm">
                                    {step.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.workflow && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Rocket
                              className="w-6 h-6 text-emerald-300"
                              strokeWidth={1.5}
                            />
                            Our Workflow
                          </h3>
                          <div className="space-y-4">
                            {service.workflow.map((step, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-emerald-400 mt-2 flex-shrink-0"></div>
                                <p className="text-zinc-300">{step}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.journey && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Eye
                              className="w-6 h-6 text-blue-300"
                              strokeWidth={1.5}
                            />
                            Consulting Journey
                          </h3>
                          <div className="space-y-4">
                            {service.journey.map((step, idx) => (
                              <div key={idx} className="flex items-start gap-4">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                  {step.step}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-white mb-1">
                                    {step.title}
                                  </h4>
                                  <p className="text-zinc-400 text-sm">
                                    {step.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {service.steps && (
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-3">
                            <Play
                              className="w-6 h-6 text-pink-300"
                              strokeWidth={1.5}
                            />
                            Steps We Follow
                          </h3>
                          <div className="space-y-4">
                            {service.steps.map((step, idx) => (
                              <div key={idx} className="flex items-start gap-4">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                  {step.step}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-white mb-1">
                                    {step.title}
                                  </h4>
                                  <p className="text-zinc-400 text-sm">
                                    {step.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Hawi Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Why Hawi Software Solutions?
            </h2>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
              We don't just deliver services—we deliver results that transform
              your business
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Security First",
                description: "Built-in protections and compliance standards",
              },
              {
                icon: Zap,
                title: "Scalable Solutions",
                description: "Grow with confidence, no limitations",
              },
              {
                icon: Eye,
                title: "Process Transparency",
                description: "Clear communication at every step",
              },
              {
                icon: CheckCircle,
                title: "Ongoing Support",
                description: "We're here for the long haul",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon
                    className="w-8 h-8 text-cyan-300"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg font-semibold tracking-tight mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our comprehensive services can elevate your
            digital presence and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-semibold rounded-full hover:from-cyan-700 hover:to-violet-700 transition group"
            >
              Request a Consultation
              <ArrowRight
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                strokeWidth={1.5}
              />
            </a>
            <button
              onClick={() => (window as any).navigateTo?.("main")}
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition"
            >
              Explore More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
