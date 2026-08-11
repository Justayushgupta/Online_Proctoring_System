import {
  ShieldCheck,
  ClipboardCheck,
  BarChart3,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Proctor<span className="text-slate-500">Secure</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 shadow-sm">
            <ShieldCheck className="h-4 w-4" />
            Secure Online Assessment
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Reliable online assessments with intelligent proctoring.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Conduct timed online examinations with secure candidate
            authentication, assessment management and real-time
            proctoring violation tracking.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Login to continue
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/register"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Candidate Registration
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          <FeatureCard
            icon={ClipboardCheck}
            title="Structured Assessments"
            description="Create timed examinations, manage questions and evaluate candidate performance."
          />

          <FeatureCard
            icon={ShieldCheck}
            title="Proctoring"
            description="Track tab switches, fullscreen exits, face detection events and other violations."
          />

          <FeatureCard
            icon={BarChart3}
            title="Detailed Reports"
            description="Review results, candidate performance and proctoring risk from one dashboard."
          />
        </div>
      </section>
    </main>
  );
};

const FeatureCard = ({
  icon: Icon,
  title,
  description
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-800">
        <Icon className="h-5 w-5" />
      </div>

      <h2 className="mt-5 text-base font-semibold text-slate-900">
        {title}
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
};

export default LandingPage;