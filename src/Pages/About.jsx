import React from "react";
import { ArrowRight } from "lucide-react";
import CountUp from "react-countup";

export default function About() {
  const stats = [
    { end: 100, prefix: "~$", suffix: "B", label: "Cumulative Trading Volume" },
    {
      end: 0.8,
      prefix: "",
      suffix: "%",
      label: "Of Global Crypto Spot Trading",
    },
    {
      end: 30,
      prefix: "~",
      suffix: "",
      label: "Gravity Teammates (& growing)",
    },
    { end: 25, prefix: "", suffix: "+", label: "Leading Global Exchanges" },
    { end: 1200, prefix: "", suffix: "+", label: "Crypto-Assets Pairs" },
    { end: 5, prefix: "", suffix: "B+", label: "Trades Done to Date" },
  ];

  const services = [
    {
      title: "Crypto Market Making",
      description:
        "Global crypto liquidity provider and algorithmic market maker. We trade digital assets on centralized exchanges in over 15 countries worldwide.",
      cta: "Learn More",
    },
    {
      title: "Market Making for Projects",
      description:
        "Accelerate your token's journey by boosting its liquidity. We build long-term relationships and support projects with services, expertise and network.",
      cta: "Learn More",
    },
    {
      title: "Market Making for Exchanges",
      description:
        "Attract traders and projects with deep order books. Our services help exchanges gain market-leading positions of up to 90% market dominance.",
      cta: "Learn More",
    },
  ];

  function CounterCard({ end, prefix, suffix, label }) {
    return (
      <div className="text-center p-4 bg-slate-800 rounded-lg">
        <div className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#6569d1] to-[#6ca5d8]">
          {prefix}
          <CountUp end={end} duration={6} separator="," />
          {suffix}
        </div>
        <p className="text-gray-400 mt-2">{label}</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900">
      <section className="min-h-[80vh] flex items-center justify-center px-4 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991] mb-6">
            Gravity Team
          </h1>
          <p className="text-2xl text-gray-300 mb-4">
            On a mission to balance the supply and demand across crypto markets
            worldwide
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A crypto-native market maker founded by traders, developers, and
            innovators who are strong believers and supporters of the future of
            decentralization and digital assets.
          </p>
        </div>
      </section>

      <section className="px-4 py-6 bg-slate-800">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-10 py-7">
            By The Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <CounterCard
                key={index}
                end={stat.end}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-15 min-h-[75vh] px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
          <div className="space-y-6 text-gray-300 leading-relaxed text-[16px] text-lg">
            <p>
              Founded in 2017, Gravity Team emerged from a group of
              crypto-native traders, developers, and innovators united by a
              singular vision: to balance the supply and demand across global
              crypto markets.
            </p>
            <p className="text-white/80">
              What started as a small group of passionate individuals has
              evolved into a powerhouse market maker operating across 25+
              leading global and local crypto exchanges. Today, we execute over
              5 billion trades, manage 1200+ crypto-asset pairs, and provide
              24/7 liquidity to more than 170 crypto assets.
            </p>
            <p>
              Our journey has been defined by consistency, commitment, and an
              unwavering belief in the power of decentralized finance. We've
              become an indispensable part of the market-making ecosystem,
              trusted by exchanges and projects worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="py-15 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-white text-center mb-10">
            What We Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition"
              >
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <button className="text-transparent bg-clip-text bg-linear-to-r from-[#6569d1] to-[#6ca5d8] font-semibold flex items-center gap-2 hover:gap-3 transition">
                  {service.cta}
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            We are always open to discuss new value-adding partnerships. Reach
            out if you're an exchange, project, trader, or developer looking to
            improve crypto markets with us.
          </p>
          <button className="bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991] text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg transition-all hover:scale-105">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
}