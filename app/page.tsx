import { ArrowRight, CheckCircle2, ChevronRight, Clock3, ShieldCheck, Sparkles, Users } from "lucide-react";

const pillars = [
  {
    title: "Discovery & Roadmap",
    description:
      "We map your workflows, pain points, and readiness, then align a practical AI roadmap with leadership.",
  },
  {
    title: "Pilot & Team Training",
    description:
      "Hands-on pilots and role-specific training help teams use AI in real tasks, not just in demos.",
  },
  {
    title: "Internal Champions",
    description:
      "We develop in-house AI champions so adoption continues and compounds after our engagement ends.",
  },
];

const proofPoints = [
  "HRD-accredited training delivery",
  "Enterprise-friendly rollout framework",
  "Practical focus: productivity, content, and sales workflows",
];

const faqs = [
  {
    q: "Who is this for?",
    a: "Mid-size and enterprise teams that want practical AI adoption across departments, not one-off workshops.",
  },
  {
    q: "How long does implementation take?",
    a: "Most clients start with a 2-4 week discovery + pilot phase, then scale by department based on outcomes.",
  },
  {
    q: "What do we get from the Readiness Scorecard?",
    a: "A clear capability score, key gaps, priority use cases, and a recommended 90-day action plan.",
  },
  {
    q: "Do you support data/privacy concerns?",
    a: "Yes. We include governance, tool selection guardrails, and internal usage policies in each rollout plan.",
  },
];

export default function Main() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#F97316] selection:text-white">
      <nav className="sticky top-0 z-30 border-b border-[#1F1F1F] bg-[#0A0A0A]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            AI Boost Center
          </div>
          <div className="hidden gap-8 text-sm text-[#A0A0A0] md:flex">
            <a href="#system" className="transition hover:text-white">
              System
            </a>
            <a href="#proof" className="transition hover:text-white">
              Proof
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </div>
          <a
            href="#cta"
            className="rounded-full bg-[#F97316] px-4 py-2 text-sm font-semibold transition hover:scale-105"
          >
            Book Discovery
          </a>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 pt-20 md:grid-cols-2 md:items-center md:pt-28">
        <div>
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FB923C]">
            <Sparkles className="h-4 w-4" /> Malaysia&apos;s AI Adoption Partner
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Stop running AI workshops.
            <span className="block bg-gradient-to-r from-[#F97316] to-[#FDBA74] bg-clip-text text-transparent">
              Start building AI capability.
            </span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-[#A0A0A0]">
            We help enterprises roll out AI through a structured system: discovery, practical pilots, and internal champions.
            The result is adoption that lasts beyond the training room.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-3 font-semibold transition hover:scale-105"
            >
              Get Readiness Scorecard
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#system"
              className="inline-flex items-center gap-2 rounded-full border border-[#303030] px-6 py-3 text-[#D0D0D0] transition hover:bg-[#181818]"
            >
              See the 3-Phase System
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-[#232323] bg-[#111111] p-8 shadow-2xl shadow-black/40">
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#FB923C]">What you get</p>
          <ul className="space-y-4 text-[#D9D9D9]">
            {proofPoints.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#F97316]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#232323] pt-6 text-center">
            <div>
              <p className="text-2xl font-bold text-[#F97316]">3</p>
              <p className="text-xs text-[#8A8A8A]">Phases</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#F97316]">90d</p>
              <p className="text-xs text-[#8A8A8A]">Action Plan</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#F97316]">1</p>
              <p className="text-xs text-[#8A8A8A]">Unified System</p>
            </div>
          </div>
        </div>
      </section>

      <section id="system" className="border-y border-[#1F1F1F] bg-[#101010] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            The 3-Phase <span className="text-[#F97316]">Adoption System</span>
          </h2>
          <p className="mb-10 max-w-2xl text-[#9A9A9A]">
            A practical sequence for turning AI interest into repeatable execution across teams.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((item, index) => (
              <article key={item.title} className="rounded-3xl border border-[#242424] bg-[#141414] p-6">
                <p className="mb-4 text-sm font-mono text-[#FB923C]">0{index + 1}</p>
                <h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
                <p className="text-[#A0A0A0]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-8 text-3xl font-bold md:text-4xl">Why teams trust us</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#252525] bg-[#121212] p-6">
            <Users className="mb-3 h-7 w-7 text-[#F97316]" />
            <h3 className="mb-2 font-semibold">Cross-functional enablement</h3>
            <p className="text-sm text-[#A0A0A0]">Training and pilots are tailored by department to reduce resistance and speed adoption.</p>
          </div>
          <div className="rounded-2xl border border-[#252525] bg-[#121212] p-6">
            <Clock3 className="mb-3 h-7 w-7 text-[#F97316]" />
            <h3 className="mb-2 font-semibold">Fast time-to-value</h3>
            <p className="text-sm text-[#A0A0A0]">Early pilot outcomes create momentum and help leadership prioritize scaled rollouts.</p>
          </div>
          <div className="rounded-2xl border border-[#252525] bg-[#121212] p-6">
            <ShieldCheck className="mb-3 h-7 w-7 text-[#F97316]" />
            <h3 className="mb-2 font-semibold">Governance-aware implementation</h3>
            <p className="text-sm text-[#A0A0A0]">We align adoption with internal policy, data sensitivity, and enterprise standards.</p>
          </div>
        </div>
      </section>

      <section id="faq" className="border-y border-[#1F1F1F] bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details key={item.q} className="rounded-2xl border border-[#262626] bg-[#131313] p-5">
                <summary className="cursor-pointer list-none font-semibold">{item.q}</summary>
                <p className="pt-3 text-[#A0A0A0]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] border border-[#262626] bg-gradient-to-b from-[#171717] to-[#101010] p-10 text-center md:p-16">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">
            Ready to build internal AI champions?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-[#9B9B9B]">
            Start with the AI Adoption Readiness Scorecard and get a clear path to enterprise-wide implementation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-[#F97316] px-7 py-3 font-semibold transition hover:scale-105">
              Book Discovery Call
            </button>
            <button className="rounded-full border border-[#333] px-7 py-3 font-semibold text-[#D8D8D8] transition hover:bg-[#1D1D1D]">
              Get Scorecard
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
