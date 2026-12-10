
import React, { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Check,
  BriefcaseBusiness,
  CalendarDays,
  UserRound,
} from "lucide-react";

const projectOptions = {
  Website: [
    "Business Website",
    "Portfolio Website",
    "Landing Page",
    "Corporate Website",
  ],
  "Web Application": [
    "Admin Dashboard",
    "SaaS Platform",
    "Booking System",
    "Management System",
    "Custom Web Application",
  ],
  "E-Commerce": [
    "Online Store",
    "Multi-Vendor Marketplace",
    "Product Catalog",
  ],
  "Website Redesign": [
    "Complete Website Redesign",
    "UI/UX Improvement",
    "Mobile Responsive Design",
    "Performance Optimization",
  ],
  Other: [],
};

const timelineOptions = [
  "As Soon As Possible",
  "Within 1–2 Weeks",
  "Within a Month",
  "Flexible Timeline",
];

const Contact = () => {
  const [step, setStep] = useState(1);

  const [service, setService] = useState("");
  const [projectType, setProjectType] = useState("");
  const [projectMessage, setProjectMessage] = useState("");
  const [timeline, setTimeline] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const currentOptions = projectOptions[service] || [];

  const handleBack = () => {
    setStep((current) => Math.max(1, current - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("https://getform.io/f/ayvvkrgb", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch {
      alert("Unable to send your request. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setService("");
    setProjectType("");
    setProjectMessage("");
    setTimeline("");
    setName("");
    setEmail("");
    setPhone("");
    setSubmitted(false);
  };

  const options = (items, onSelect) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onSelect(item)}
          className="group min-h-[58px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.025] text-left text-sm font-medium text-gray-800 dark:text-gray-200 hover:border-blue-500 hover:bg-blue-50/60 dark:hover:bg-blue-500/[0.06] transition-all duration-300"
        >
          <span>{item}</span>
          <ArrowRight
            size={16}
            className="shrink-0 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all"
          />
        </button>
      ))}
    </div>
  );

  const stepHeading = {
    1: "What are you looking for?",
    2: service === "Other"
      ? "Tell me about your project"
      : "Choose your project type",
    3: "When would you like to start?",
    4: "Let's get in touch.",
  };

  return (
    <section
      id="contact"
      className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white px-6 md:px-12 lg:px-20 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

        {/* LEFT SIDE */}
        <div className="lg:sticky lg:top-28">

          <div className="flex items-center gap-3 mb-7">
            <span className="w-8 h-[2px] bg-blue-500" />
            <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-[3px]">
              Contact
            </p>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Let’s Build
            <span className="block text-blue-500">
              Something Amazing
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm md:text-base leading-8 text-gray-600 dark:text-gray-400">
            Have a project idea, business website or full stack application
            in mind? Let's connect and create something modern, fast and
            professional.
          </p>

          {/* CONTACT DETAILS */}
          <div className="mt-10 space-y-4">

            <a
              href="mailto:shahranpasha899@gmail.com"
              className="flex items-center gap-4 p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.035] hover:border-blue-500/50 transition-colors"
            >
              <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-blue-500/10 text-blue-500">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[2px] text-gray-500">
                  Email
                </p>
                <p className="mt-1 text-sm md:text-base font-semibold">
                  shahranpasha899@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.035]">
              <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-blue-500/10 text-blue-500">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[2px] text-gray-500">
                  Location
                </p>
                <p className="mt-1 text-sm md:text-base font-semibold">
                  Delhi, India
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="relative rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#101010] p-6 md:p-8 shadow-sm">

          {submitted ? (
            <div className="py-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <Check size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Request Submitted
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-400">
                Thank you for sharing your project details. I'll get back to you soon.
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="mt-7 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <>
              {/* FORM HEADER */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                  <BriefcaseBusiness size={19} />
                </div>

                <p className="text-xs font-semibold uppercase tracking-[2px] text-blue-600 dark:text-blue-400">
                  Project Enquiry
                </p>
              </div>

              <h3 className="mt-6 text-2xl md:text-3xl font-bold tracking-tight">
                {stepHeading[step]}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                {step === 1 && "Select the service you are interested in."}
                {step === 2 && service === "Other" && "Describe your requirements, idea and what you want to build."}
                {step === 2 && service !== "Other" && "Choose the type of project you have in mind."}
                {step === 3 && "Choose your preferred project timeline."}
                {step === 4 && "Share your details so we can connect."}
              </p>

              <div className="mt-8">

                {/* STEP 1: SERVICE */}
                {step === 1 && (
                  <div className="animate-[fadeIn_0.3s_ease-out]">
                    {options(Object.keys(projectOptions), (value) => {
                      setService(value);
                      setProjectType("");
                      setProjectMessage("");
                      setStep(2);
                    })}
                  </div>
                )}

                {/* STEP 2: PROJECT TYPE OR CUSTOM MESSAGE */}
                {step === 2 && service !== "Other" && (
                  <div className="animate-[fadeIn_0.3s_ease-out]">
                    {options(currentOptions, (value) => {
                      setProjectType(value);
                      setStep(3);
                    })}
                  </div>
                )}

                {step === 2 && service === "Other" && (
                  <div className="animate-[fadeIn_0.3s_ease-out] space-y-4">

                    <textarea
                      value={projectMessage}
                      onChange={(e) => setProjectMessage(e.target.value)}
                      rows={6}
                      placeholder="Describe your project in detail. What do you want to build? What features do you need? Share your requirements here..."
                      className="w-full p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.035] text-gray-900 dark:text-white text-sm leading-7 placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none resize-y focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                    />

                    <button
                      type="button"
                      disabled={!projectMessage.trim()}
                      onClick={() => {
                        setProjectType("Custom Project");
                        setStep(3);
                      }}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all"
                    >
                      Continue
                      <ArrowRight size={17} />
                    </button>
                  </div>
                )}

                {/* STEP 3: TIMELINE */}
                {step === 3 && (
                  <div className="animate-[fadeIn_0.3s_ease-out]">
                    <div className="flex items-center gap-2 mb-5">
                      <CalendarDays size={18} className="text-blue-500" />
                      <span className="text-sm font-semibold">
                        Select your timeline
                      </span>
                    </div>

                    {options(timelineOptions, (value) => {
                      setTimeline(value);
                      setStep(4);
                    })}
                  </div>
                )}

                {/* STEP 4: CONTACT DETAILS */}
                {step === 4 && (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5 animate-[fadeIn_0.3s_ease-out]"
                  >
                    <input type="hidden" name="service" value={service} />
                    <input type="hidden" name="project_type" value={projectType} />
                    <input type="hidden" name="project_details" value={projectMessage} />
                    <input type="hidden" name="timeline" value={timeline} />

                    {/* PROJECT SUMMARY */}
                    <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.035] p-5">
                      <p className="text-[10px] uppercase tracking-[2px] text-gray-500 mb-4">
                        Project Summary
                      </p>

                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-500">Service</span>
                          <span className="font-medium text-right">{service}</span>
                        </div>

                        <div className="flex justify-between gap-4">
                          <span className="text-gray-500">Project</span>
                          <span className="font-medium text-right">{projectType}</span>
                        </div>

                        <div className="flex justify-between gap-4">
                          <span className="text-gray-500">Timeline</span>
                          <span className="font-medium text-right">{timeline}</span>
                        </div>

                        {service === "Other" && (
                          <div className="pt-3 border-t border-gray-200 dark:border-white/10">
                            <p className="text-gray-500 mb-2">Project Details</p>
                            <p className="leading-6 whitespace-pre-wrap">
                              {projectMessage}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* CONTACT INPUTS */}
                    <div className="flex items-center gap-2 pt-2">
                      <UserRound size={18} className="text-blue-500" />
                      <span className="text-sm font-semibold">
                        Your Contact Details
                      </span>
                    </div>

                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Full Name"
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.025] text-gray-900 dark:text-white text-sm outline-none focus:border-blue-500 transition-colors"
                    />

                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Email Address"
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.025] text-gray-900 dark:text-white text-sm outline-none focus:border-blue-500 transition-colors"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number (Optional)"
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.025] text-gray-900 dark:text-white text-sm outline-none focus:border-blue-500 transition-colors"
                    />

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-all duration-300"
                    >
                      {sending ? "Sending..." : "Submit Request"}
                      {!sending && <ArrowRight size={17} />}
                    </button>
                  </form>
                )}
              </div>

              {/* BACK NAVIGATION */}
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-500 transition-colors"
                >
                  <ArrowLeft size={16} />
                  Go Back
                </button>
              )}

            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
