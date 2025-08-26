import React from "react";
import {
  Target,
  Eye,
  Users2,
  Heart,
  Shield,
  Lightbulb,
  Zap,
  CheckCircle,
  Mail,
  Phone,
  Code,
  Smartphone,
  ShoppingBag,
  TestTube,
  FileText,
  GraduationCap,
  Users,
  ArrowLeft,
} from "lucide-react";
import { companyInfo } from "../data";

const AboutUsPage: React.FC = () => {
  // Image paths - replace with URLs when deploying
  const teamPhoto = "/images/team.jpg"; // Replace with: "https://your-domain.com/images/team.jpg"
  const ceoPhoto = "/images/ceo.jpg"; // Replace with: "https://your-domain.com/images/ceo.jpg"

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
            Empowering Businesses.
            <br />
            Building the Future.
          </h1>
          <p className="mt-6 text-xl sm:text-2xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            We are a passionate team of innovators, engineers, and consultants
            committed to transforming ideas into impactful digital solutions.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
                Who We Are
              </h2>
              <div className="space-y-6 text-zinc-300 leading-relaxed">
                <p className="text-lg">
                  Hawi Software Solutions (HSS) is a client-focused technology
                  company based in Adama, Ethiopia, delivering world-class
                  custom software, mobile apps, websites, e-commerce platforms,
                  QA services, and IT consultancy.
                </p>
                <p className="text-lg">
                  We believe technology should solve real-world challenges, not
                  create more of them. That's why we combine integrity,
                  innovation, and accountability with the latest tools to create
                  solutions that are not only powerful—but also simple,
                  reliable, and future-proof.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-violet-500/15 to-emerald-400/20 rounded-3xl blur-3xl"></div>
              <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center mx-auto mb-3">
                      <Code className="w-8 h-8 text-white" strokeWidth={1.5} />
                    </div>
                    <p className="text-sm font-medium">Custom Software</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center mx-auto mb-3">
                      <Smartphone
                        className="w-8 h-8 text-white"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-sm font-medium">Mobile Apps</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8 text-white" strokeWidth={1.5} />
                    </div>
                    <p className="text-sm font-medium">Web Development</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-rose-600 flex items-center justify-center mx-auto mb-3">
                      <ShoppingBag
                        className="w-8 h-8 text-white"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-sm font-medium">E-commerce</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="text-center lg:text-left">
              <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <Target className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mb-4">
                Our Mission
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                To create software and digital solutions that make life easier,
                businesses smarter, and the world a better place.
              </p>
            </div>
            <div className="text-center lg:text-left">
              <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <Eye className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mb-4">
                Our Vision
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                To become a world-class provider of reliable, innovative, and
                client-centered technology solutions that transform industries
                and empower communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
              We live by values that guide our decisions, culture, and client
              relationships
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {companyInfo.coreValues.map((value, index) => (
              <div key={index} className="text-center">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold tracking-tight mb-2">
                  {value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              What We Do
            </h2>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
              We provide tailored digital services designed to help
              organizations of all sizes grow and scale with confidence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Custom Software Development
              </h3>
              <p className="text-zinc-400 text-sm">
                Secure, scalable, and built to last.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Web & Mobile Development
              </h3>
              <p className="text-zinc-400 text-sm">
                Stunning, responsive, and user-friendly experiences.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                E-commerce Solutions
              </h3>
              <p className="text-zinc-400 text-sm">
                Online stores that drive sales and engagement.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
                <TestTube className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Quality Assurance & Testing
              </h3>
              <p className="text-zinc-400 text-sm">
                Ensuring reliability, performance, and security.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Software Consultancy
              </h3>
              <p className="text-zinc-400 text-sm">
                Guiding businesses to make smarter tech decisions.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-white/10 bg-white/5">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center mx-auto mb-4">
                <GraduationCap
                  className="w-8 h-8 text-white"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Products
              </h3>
              <p className="text-zinc-400 text-sm">
                From Education Management Systems to HR and Learning Management
                Systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Our Work Process
            </h2>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
              We keep things simple, clear, and collaborative.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Choose a Service
              </h3>
              <p className="text-zinc-400 text-sm">
                Select what fits your needs.
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Request a Meeting
              </h3>
              <p className="text-zinc-400 text-sm">
                We listen, learn, and understand your goals.
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                Get a Custom Plan
              </h3>
              <p className="text-zinc-400 text-sm">
                Tailored solutions made just for you.
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">
                We Make It Happen
              </h3>
              <p className="text-zinc-400 text-sm">
                From idea to reality, with ongoing support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Why Hawi Software Solutions?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <CheckCircle
                className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0"
                strokeWidth={1.5}
              />
              <p className="text-zinc-300">
                A team of highly skilled professionals with proven experience.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle
                className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0"
                strokeWidth={1.5}
              />
              <p className="text-zinc-300">
                End-to-end support—from concept to deployment and beyond.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle
                className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0"
                strokeWidth={1.5}
              />
              <p className="text-zinc-300">
                Strong track record of delivering on time, every time.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle
                className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0"
                strokeWidth={1.5}
              />
              <p className="text-zinc-300">
                A human-first approach: we build for people, not just machines.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle
                className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0"
                strokeWidth={1.5}
              />
              <p className="text-zinc-300">
                Based in Ethiopia, serving clients globally with innovation and
                cultural insight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section with Photos */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
              At Hawi, we're not just developers—we're partners in your success.
              Our team is made up of passionate professionals who love solving
              problems and building technology that matters.
            </p>
          </div>

          {/* Team Photo */}
          <div className="mb-16">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-violet-500/15 to-emerald-400/20 rounded-3xl blur-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <img
                  src={teamPhoto}
                  alt="Hawi Software Solutions Team"
                  className="w-full h-96 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    target.nextElementSibling?.classList.remove("hidden");
                  }}
                />
                <div className="hidden p-12 text-center">
                  <Users2
                    className="w-24 h-24 text-zinc-400 mx-auto mb-4"
                    strokeWidth={1.5}
                  />
                  <p className="text-zinc-400 text-lg">
                    Team photo will be displayed here
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CEO/General Manager Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl font-semibold tracking-tight mb-4">
                Leadership
              </h3>
              <p className="text-zinc-300 leading-relaxed mb-6">
                Our CEO and General Manager leads with vision, integrity, and a
                deep commitment to delivering exceptional value to our clients.
                With years of experience in technology and business, they ensure
                that every project aligns with our mission of empowering
                businesses through innovative solutions.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle
                    className="w-5 h-5 text-emerald-400 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-zinc-300">
                    Strategic vision and leadership
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle
                    className="w-5 h-5 text-emerald-400 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-zinc-300">Deep industry expertise</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle
                    className="w-5 h-5 text-emerald-400 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-zinc-300">Client-focused approach</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-violet-500/15 to-emerald-400/20 rounded-3xl blur-3xl"></div>
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                  <img
                    src={ceoPhoto}
                    alt="CEO/General Manager - Hawi Software Solutions"
                    className="w-full h-80 object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      target.nextElementSibling?.classList.remove("hidden");
                    }}
                  />
                  <div className="hidden p-8 text-center">
                    <Users
                      className="w-16 h-16 text-zinc-400 mx-auto mb-3"
                      strokeWidth={1.5}
                    />
                    <p className="text-zinc-400">
                      CEO/General Manager photo will be displayed here
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
            Let's Build the Future Together.
          </h2>
          <p className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
            Ready to turn your ideas into powerful digital solutions?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${companyInfo.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold rounded-full hover:from-cyan-600 hover:to-violet-700 transition"
            >
              <Mail className="w-5 h-5" strokeWidth={1.5} />
              Contact us at {companyInfo.email}
            </a>
            <a
              href={`tel:${companyInfo.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition"
            >
              <Phone className="w-5 h-5" strokeWidth={1.5} />
              {companyInfo.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
