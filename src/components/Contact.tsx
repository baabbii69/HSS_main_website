import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Globe2,
  Map,
  ExternalLink,
  Send,
} from "lucide-react";
import { contactInfo, serviceOptions } from "../data";

// Icon mapping for dynamic icon rendering
const iconMap: { [key: string]: React.ComponentType<any> } = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
  "globe-2": Globe2,
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    serviceInterest: "",
    projectBrief: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  // Helper function to get contact link
  const getContactLink = (info: any) => {
    if (info.type === "phone") {
      return `tel:${info.value.replace(/\s+/g, "")}`;
    }
    if (info.type === "email") {
      return `mailto:${info.value}`;
    }
    if (info.type === "website") {
      return `https://${info.value}`;
    }
    return undefined;
  };

  return (
    <section id="contact" className="relative z-10 pt-10 pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Contact & Location
            </h2>
            <div className="mt-6 space-y-4 text-sm">
              {contactInfo.map((info) => {
                const IconComponent = iconMap[info.icon];
                const link = getContactLink(info);
                return (
                  <div key={info.type} className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {IconComponent && (
                        <IconComponent
                          className="w-4 h-4 text-white/90"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <div>
                      <p className="text-zinc-300">{info.label}</p>
                      {link ? (
                        <a
                          href={link}
                          className="text-zinc-400 hover:text-white"
                          target={
                            info.type === "website" ? "_blank" : undefined
                          }
                          rel={
                            info.type === "website"
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-zinc-400">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-emerald-400/10 p-4">
              <div className="rounded-xl bg-black/40 border border-white/10 h-56 sm:h-64 w-full flex items-center justify-center">
                <div className="text-center">
                  <Map
                    className="w-6 h-6 mx-auto text-white/80"
                    strokeWidth={1.5}
                  />
                  <p className="mt-2 text-xs text-zinc-400">Map preview</p>
                  <a
                    href="https://maps.app.goo.gl/VmcKJDSCmV4VCRsx7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-cyan-200"
                  >
                    Open in Maps
                    <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Request a Meeting
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Tell us about your goals—our team will get back within 1 business
              day.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-400">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-cyan-500/40"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-cyan-500/40"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-400">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-cyan-500/40"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-cyan-500/40"
                    placeholder="+251 ..."
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-zinc-400">
                  Service Interest
                </label>
                <select
                  name="serviceInterest"
                  value={formData.serviceInterest}
                  onChange={handleInputChange}
                  className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-cyan-500/40 text-zinc-300"
                >
                  <option value="" className="bg-black">
                    Select a service
                  </option>
                  {serviceOptions.map((service, index) => (
                    <option key={index} value={service} className="bg-black">
                      {service}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-zinc-400">Project Brief</label>
                <textarea
                  rows={4}
                  name="projectBrief"
                  value={formData.projectBrief}
                  onChange={handleInputChange}
                  className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-cyan-500/40"
                  placeholder="Goals, timeline, budget..."
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-gradient-to-b from-cyan-600/30 to-cyan-500/10 hover:from-cyan-600/40 hover:to-cyan-500/20 px-4 py-2.5 text-sm font-medium"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
                Submit Request
              </button>
            </form>
            <p className="mt-3 text-[11px] text-zinc-500">
              By submitting, you agree to be contacted about your request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
