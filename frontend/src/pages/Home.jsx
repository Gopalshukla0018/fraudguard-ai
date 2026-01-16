import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Zap,
  Lock,
  Activity,
  ArrowRight,
  Server,
  Database,
} from "lucide-react";

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/*  HERO SECTION */}
      <section className="relative px-6 py-24 overflow-hidden text-white bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        {/* Background Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

        <div className="relative z-10 mx-auto text-center max-w-7xl">
          <div className="inline-flex items-center px-4 py-1 mb-6 bg-blue-800 border border-blue-400 rounded-full bg-opacity-30 border-opacity-30 backdrop-blur-sm">
            <span className="w-2 h-2 mr-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-blue-100">
              AI Model v1.0 Live & Ready
            </span>
          </div>

          <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            FraudGuard{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              AI
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mb-10 text-lg leading-relaxed text-blue-100 md:text-xl">
            Protect your financial ecosystem with next-generation Machine
            Learning. Detect fraudulent patterns in milliseconds with 99%
            accuracy.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/detect"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all transform bg-blue-500 rounded-lg shadow-lg hover:bg-blue-600 hover:scale-105 shadow-blue-500/30"
            >
              <Zap className="mr-2" size={20} />
              Launch Detector
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition bg-transparent border border-gray-400 rounded-lg hover:bg-white/10"
            >
              Learn How It Works
            </a>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="grid grid-cols-2 gap-8 px-4 py-8 mx-auto text-center divide-x divide-gray-100 max-w-7xl md:grid-cols-4">
          <div>
            <p className="text-3xl font-bold text-blue-600">98%</p>
            <p className="text-sm tracking-wide text-gray-500 uppercase">
              Accuracy Rate
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600">&lt;50ms</p>
            <p className="text-sm tracking-wide text-gray-500 uppercase">
              Response Time
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600">24/7</p>
            <p className="text-sm tracking-wide text-gray-500 uppercase">
              Availability
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600">100%</p>
            <p className="text-sm tracking-wide text-gray-500 uppercase">
              Secure
            </p>
          </div>
        </div>
      </div>

      {/*  FEATURES SECTION */}
      <section className="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Why Choose FraudGuard?
          </h2>
          <p className="text-xl text-gray-500">
            Built for speed, accuracy, and enterprise-grade security.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <FeatureCard
            icon={<Activity className="text-blue-600" size={32} />}
            title="Real-time Analysis"
            desc="Our Random Forest algorithm processes transaction vectors instantly to flag anomalies before they happen."
          />
          <FeatureCard
            icon={<Lock className="text-green-600" size={32} />}
            title="Zero-Knowledge Privacy"
            desc="We analyze patterns, not identities. Your data is processed in memory and never stored persistently."
          />
          <FeatureCard
            icon={<Server className="text-purple-600" size={32} />}
            title="Scalable Architecture"
            desc="Built on Node.js and Python, designed to handle thousands of concurrent requests without latency."
          />
        </div>
      </section>

      {/* HOW IT WORKS  */}
      <section id="how-it-works" className="py-24 bg-gray-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              How It Works
            </h2>
          </div>

          <div className="relative">
            {/* Connecting Line = Desktop Only */}
            <div className="absolute left-0 z-0 hidden w-full h-1 -translate-y-1/2 bg-gray-300 md:block top-1/2"></div>

            <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-4">
              <StepCard
                number="1"
                title="Input Data"
                desc="User enters transaction details (Amount, Balance)."
              />
              <StepCard
                number="2"
                title="API Transmission"
                desc="Node.js sends encrypted data to the Python Engine."
              />
              <StepCard
                number="3"
                title="AI Prediction"
                desc="Model runs classification on 4 key parameters."
              />
              <StepCard
                number="4"
                title="Instant Result"
                desc="Frontend displays Fraud/Safe status immediately."
              />
            </div>
          </div>
        </div>
      </section>

      {/*  CTA SECTION */}
      <section className="max-w-5xl px-4 py-20 mx-auto">
        <div className="relative p-10 overflow-hidden text-center shadow-2xl bg-slate-900 rounded-3xl md:p-16">
          {/* Abstract Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 transform translate-x-1/2 -translate-y-1/2 bg-blue-600 rounded-full mix-blend-overlay opacity-20"></div>

          <h2 className="relative z-10 mb-6 text-3xl font-bold text-white md:text-4xl">
            Ready to secure your transactions?
          </h2>
          <p className="relative z-10 max-w-2xl mx-auto mb-10 text-lg text-gray-300">
            Join the future of financial security. Test the model with custom
            inputs and see the magic of AI.
          </p>
          <Link
            to="/detect"
            className="relative z-10 inline-flex items-center px-8 py-4 text-lg font-bold transition transform bg-white rounded-full shadow-lg text-slate-900 hover:bg-blue-50 hover:scale-105"
          >
            Start Detection
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="text-center text-gray-500">
          <p>© 2026 FraudGuard AI</p>
        </div>
      </footer>
    </div>
  );
}



const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-8 transition-all duration-300 bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-xl hover:-translate-y-1">
    <div className="flex items-center justify-center mb-6 bg-gray-50 w-14 h-14 rounded-xl">
      {icon}
    </div>
    <h3 className="mb-3 text-xl font-bold text-gray-900">{title}</h3>
    <p className="leading-relaxed text-gray-600">{desc}</p>
  </div>
);

const StepCard = ({ number, title, desc }) => (
  <div className="flex flex-col items-center p-6 text-center transition transform bg-white border border-gray-100 shadow-md rounded-xl hover:scale-105">
    <div className="flex items-center justify-center w-12 h-12 mb-4 text-xl font-bold text-white bg-blue-600 rounded-full shadow-lg ring-4 ring-white">
      {number}
    </div>
    <h4 className="mb-2 text-lg font-bold text-gray-900">{title}</h4>
    <p className="text-sm text-gray-500">{desc}</p>
  </div>
);

export default Home;
