import React from "react";
import {
  ArrowRight,
  Zap,
  Brain,
  Globe,
  BarChart3,
  Shield,
  Gauge,
} from "lucide-react";
import CountUp from "react-countup";

export default function Algorithmic() {
  const features = [
    {
      title: "Fully Automated",
      description: "24/7 operation without manual intervention",
    },

    {
      title: "Proprietary Technology",
      description: "Custom-built quantitative models",
    },

    { title: "Multi-Exchange", description: "Operates across 25+ exchanges" },

    {
      title: "Data-Driven",
      description: "Advanced analytics & machine learning",
    },

    {
      title: "Risk Management",
      description: "Sophisticated monitoring & controls",
    },

    { title: "Ultra-Low Latency", description: "Millisecond execution speeds" },
  ];

  const steps = [
    {
      number: 1,
      title: "Data Collection",
      desc: "Real-time market data from all exchanges",
    },
    { number: 2, title: "Analysis", desc: "ML models process patterns" },
    { number: 3, title: "Decision", desc: "Execute optimal strategy" },
    { number: 4, title: "Execution", desc: "Lightning-fast order placement" },
    { number: 5, title: "Monitor", desc: "Real-time performance tracking" },
  ];

  const metrics = [
    { value: 5, suffix: "B+", label: "Trades Executed" },
    { value: 99.9, suffix: "%", label: "Uptime" },
    { value: 50, suffix: "ms", label: "Average Latency" },
    { value: 170, suffix: "+", label: "Assets Covered" },
  ];

  const advantages = [
    {
      icon: "⚡",
      title: "Speed & Efficiency",
      desc: "Sub-millisecond execution across multiple exchanges ensures you capture opportunities before the market moves.",
    },
    {
      icon: "🎯",
      title: "Accuracy & Reliability",
      desc: "Proven track record with 5 billion+ executed trades. Consistent performance across market cycles.",
    },
    {
      icon: "🔒",
      title: "Security & Compliance",
      desc: "Enterprise-grade security with full regulatory compliance. Your assets and data are always protected.",
    },
    {
      icon: "📈",
      title: "Scalability",
      desc: "Scales seamlessly from single assets to 1200+ trading pairs across 25+ exchanges globally.",
    },
  ];

  const useCases = [
    {
      icon: "🏦",
      title: "Exchanges",
      desc: "Deep order books and market-leading liquidity up to 90% market dominance",
    },
    {
      icon: "🚀",
      title: "Projects",
      desc: "Launch with confidence. Boost token liquidity and market presence",
    },
    {
      icon: "📊",
      title: "Traders",
      desc: "Leverage our technology for consistent returns and smart execution",
    },
  ];

  function MetricCounter({ value, suffix, label }) {
    return (
      <div className="bg-slate-800 rounded-lg p-8 text-center">
        <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6569d1] to-[#6ca5d8]">
          <CountUp end={value} duration={2} decimals={value < 100 ? 1 : 0} />
          {suffix}
        </p>
        <p className="text-gray-400 mt-2 text-sm">{label}</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex items-center justify-center px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991] mb-6">
            Advanced Algorithmic Trading
          </h1>
          <p className="text-xl text-gray-300">
            Our fully automated proprietary quantitative trading software powers
            24/7 liquidity across 170+ crypto assets
          </p>
        </div>
      </section>

      {/* What is Algorithmic Trading */}
      <section className="py-20 px-4 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12">
            What is Algorithmic Trading?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6569d1] to-[#6ca5d8] mb-6">
                Automated. Data-Driven. Intelligent.
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Algorithmic trading uses computer programs to execute trades
                based on predetermined logic and market conditions. Our system
                processes vast amounts of data in milliseconds, making optimal
                trading decisions 24/7 without human intervention.
              </p>
              <p className="text-gray-400 leading-relaxed">
                This approach eliminates emotional decision-making, reduces
                latency, and scales across multiple exchanges simultaneously.
              </p>
            </div>
            <div className="bg-slate-700 rounded-lg h-80 flex items-center justify-center text-gray-400">
              📊 Visualization / Diagram Here
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-8 border-l-4 border-gradient-to-r from-[#6569d1] to-[#6ca5d8] hover:bg-slate-700 transition"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-[#6569d1] to-[#6ca5d8] rounded-full mb-4"></div>
                <h3 className="text-lg font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            How Our Algorithm Works
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div className="w-16 h-16 bg-gradient-to-r from-[#6569d1] to-[#6ca5d8] rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                  {step.number}
                </div>
                <h4 className="text-white font-semibold text-center mb-2">
                  {step.title}
                </h4>
                <p className="text-gray-400 text-sm text-center">{step.desc}</p>
                {index < steps.length - 1 && (
                  <div className="hidden md:block w-8 h-1 bg-gradient-to-r from-[#6569d1] to-[#6ca5d8] mt-6 ml-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Performance Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <MetricCounter
                key={index}
                value={metric.value}
                suffix={metric.suffix}
                label={metric.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Why Our Algorithm Stands Out
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="bg-slate-700 rounded-lg p-8 border-t-4 border-gradient-to-r from-[#6569d1] to-[#6ca5d8]"
              >
                <div className="text-4xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {advantage.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {advantage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Who Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-8 text-center hover:bg-slate-700 transition"
              >
                <div className="text-5xl mb-4">{useCase.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {useCase.title}
                </h3>
                <p className="text-gray-400">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-slate-800 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Power Your Trading?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Let's discuss how our algorithm can transform your crypto market
            strategy
          </p>
          <button className="bg-gradient-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991] text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg transition-all hover:scale-105">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
