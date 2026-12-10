
import {
  Check,
  Crown,
  Rocket,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";

import Contact from "./Contact";

const plans = [
  {
    icon: <Zap size={24} />,
    name: "Basic",
    price: "₹1,400",
    pages: "1 - 2 Pages",
    desc: "Perfect for small updates, landing pages, and quick business websites.",
    features: [
      "Responsive Design",
      "Modern Landing Page",
      "Mobile Friendly Layout",
      "Basic Animations",
      "WhatsApp Integration",
    ],
    button: "Get Started",
    popular: true,
  },
  {
    icon: <Sparkles size={24} />,
    name: "Starter",
    price: "₹4,999",
    pages: "1 - 5 Pages",
    desc: "Perfect for personal brands and startups.",
    features: [
      "Responsive Design",
      "Contact Form Integration",
      "Basic SEO Optimization",
      "Fast Performance",
    ],
    button: "Get Started",
    popular: false,
  },
  {
    icon: <Rocket size={24} />,
    name: "Professional",
    price: "₹12,499",
    pages: "5 - 9 Pages",
    desc: "Best for businesses and growing brands.",
    features: [
      "Modern UI/UX Design",
      "Admin Dashboard",
      "API Integrations",
      "Authentication System",
      "Priority Support",
    ],
    button: "Get Started",
    popular: true,
  },
  {
    icon: <Crown size={24} />,
    name: "Enterprise",
    price: "Custom",
    pages: "10+ Pages",
    desc: "Advanced scalable solutions for large projects.",
    features: [
      "Full Stack Web Application",
      "Database Integration",
      "Custom Features",
      "Advanced Authentication",
      "High Performance Optimization",
      "Maintenance & Support",
    ],
    button: "Get Started",
    popular: false,
  },
];

const Pricing = () => {
  const scrollToContact = () => {
    const section = document.getElementById("contact");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <main className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white transition-colors duration-300">

      {/* PRICING SECTION */}
      <section className="relative px-6 md:px-12 lg:px-20 pt-32 pb-24">

        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADING */}
          <div className="max-w-3xl mx-auto text-center">

            <div className="flex items-center justify-center gap-3 mb-7">
              <span className="w-8 h-[2px] bg-blue-500" />
              <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-[3px]">
                Pricing & Packages
              </p>
              <span className="w-8 h-[2px] bg-blue-500" />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Simple Pricing.
              <span className="block text-blue-500">
                Powerful Results.
              </span>
            </h1>

            <p className="mt-6 text-base md:text-lg leading-8 text-gray-600 dark:text-gray-400">
              Choose the right package for your business. Transparent
              pricing, modern design and development solutions
              built around your goals.
            </p>

          </div>

          {/* PRICING CARDS */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">

            {plans.map((plan) => (

              <article
                key={plan.name}
                className={`
                  relative flex flex-col p-7 md:p-8 rounded-2xl
                  border transition-all duration-300
                  hover:-translate-y-1
                  ${
                    plan.popular
                      ? "border-blue-500 bg-blue-50/50 dark:bg-blue-500/[0.06]"
                      : "border-gray-200 dark:border-white/10 bg-white dark:bg-[#101010]"
                  }
                `}
              >

                {/* POPULAR LABEL */}
                {plan.popular && (
                  <div className="absolute top-0 right-7 -translate-y-1/2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-blue-600 text-white text-[10px] font-semibold uppercase tracking-[1.5px]">
                      Popular Choice
                    </span>
                  </div>
                )}

                {/* PLAN ICON */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                  {plan.icon}
                </div>

                {/* PLAN NAME */}
                <h2 className="mt-7 text-2xl font-bold text-gray-900 dark:text-white">
                  {plan.name}
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400 min-h-[72px]">
                  {plan.desc}
                </p>

                {/* PRICE */}
                <div className="mt-7">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                      {plan.price}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    One-time payment
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 border-l-2 border-blue-500 pl-3">
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {plan.pages}
                    </span>
                  </div>
                </div>

                {/* DIVIDER */}
                <div className="my-7 border-t border-gray-200 dark:border-white/10" />

                {/* FEATURES */}
                <div className="flex-1">
                  <p className="mb-5 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500">
                    What's Included
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-0.5 flex-shrink-0 text-blue-600 dark:text-blue-400">
                          <Check size={17} strokeWidth={2.5} />
                        </span>

                        <span className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BUTTON */}
                <button
                  type="button"
                  onClick={scrollToContact}
                  className={`
                    mt-9 w-full flex items-center justify-center gap-3
                    px-5 py-3.5 rounded-lg text-sm font-semibold
                    transition-all duration-300
                    ${
                      plan.popular
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border border-gray-300 dark:border-white/15 text-gray-900 dark:text-white hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
                    }
                  `}
                >
                  {plan.button}
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

              </article>

            ))}

          </div>

          {/* BOTTOM NOTE */}
          <div className="mt-12 text-center">
             <p className="text-xs md:text-sm text-gray-500 dark:text-gray-500">
    * Domain registration and web hosting charges are not included in the package price.
    These will be billed separately.
  </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <Contact />

    </main>
  );
};

export default Pricing;
