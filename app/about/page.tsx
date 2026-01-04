import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Charuta Kulkarni",
  description:
    "From architecture to AI agent design — learn about my journey and approach to solving complex design problems.",
};

const skills = [
  {
    category: "AI & Agent Design",
    items: [
      "AI Agent Interaction Design",
      "Conversational UX",
      "Multi-Agent Orchestration",
      "Human-AI Collaboration Patterns",
    ],
  },
  {
    category: "UX Design",
    items: [
      "User Research & Testing",
      "Information Architecture",
      "Interaction Design",
      "Design Systems",
      "Prototyping",
    ],
  },
  {
    category: "Tools",
    items: [
      "Figma & FigJam",
      "Maze & UserTesting",
      "Amplitude & Mixpanel",
      "Dovetail",
      "Loom",
    ],
  },
  {
    category: "Domain Expertise",
    items: [
      "B2B Enterprise SaaS",
      "Marketing Automation",
      "Customer Data Platforms",
      "Ad Tech",
    ],
  },
];

const experience = [
  {
    company: "Treasure Data",
    role: "Senior Product Designer",
    period: "2023 - Present",
    location: "San Francisco Bay Area",
    description:
      "Leading AI/Agent UX design for enterprise marketing automation. Spearheading the company's pivot to AI-first products, designing agent orchestration systems and creative AI tools.",
    highlights: [
      "Designed AI Creative Agent reducing campaign creation time by 60%",
      "Led UX for multi-agent orchestration platform",
      "Established AI interaction design patterns for the organization",
    ],
  },
  {
    company: "Various Startups",
    role: "Product Designer (Contract/Internship)",
    period: "2021 - 2023",
    location: "San Francisco Bay Area",
    description:
      "Built product design expertise through hands-on work at early-stage startups in fintech, real estate, and social platforms.",
    highlights: [
      "FutureFund: Increased donation completion by 35%",
      "Simpl.RE: Reduced approval turnaround by 50%",
      "Completed Google UX Design Certificate",
    ],
  },
  {
    company: "Architecture Practice",
    role: "Architectural Designer",
    period: "2014 - 2021",
    location: "India & USA",
    description:
      "9 years designing physical spaces, urban environments, and place-making projects. This foundation shapes my approach to designing digital experiences.",
    highlights: [
      "Led design for commercial and residential projects",
      "Urban design and master planning experience",
      "Project management and cross-functional collaboration",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40">
      {/* Hero Section */}
      <section className="container-wide pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Text */}
          <div>
            <h1 className="heading-1 mb-6">
              From Architecture
              <br />
              <span className="text-teal-600">to AI</span>
            </h1>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                I&apos;m a multidisciplinary designer with a unique path: 9 years in
                architectural design followed by a deliberate transition into tech.
                This journey taught me that great design—whether physical or
                digital—starts with deeply understanding how people move through
                spaces and systems.
              </p>
              <p>
                Today, I specialize in designing AI agent experiences for
                enterprise customers. At Treasure Data, I&apos;m helping marketers
                harness AI to transform their workflows—making complex technology
                feel intuitive and trustworthy.
              </p>
              <p>
                I&apos;m particularly interested in the unique challenges of AI/agent
                design: building user trust, designing for AI uncertainty, and
                creating human-AI collaboration patterns that enhance rather than
                replace human judgment.
              </p>
            </div>
          </div>

          {/* Right - Photo Placeholder */}
          <div className="lg:sticky lg:top-32">
            <div className="aspect-[4/5] bg-gradient-to-br from-navy-100 to-teal-100 rounded-2xl flex items-center justify-center">
              <span className="text-gray-400">Profile photo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="container-wide">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Design Philosophy
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-600/20 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Human-Centered AI</h3>
              <p className="text-gray-400">
                AI should augment human capabilities, not replace them. I design
                for transparency and control, ensuring users always understand
                what the AI is doing and why.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-600/20 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Simplify Complexity</h3>
              <p className="text-gray-400">
                Enterprise software doesn&apos;t have to feel enterprise. I bring
                consumer-grade simplicity to complex B2B workflows without
                sacrificing power.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-600/20 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Measure Impact</h3>
              <p className="text-gray-400">
                Beautiful design means nothing without results. I tie every design
                decision to measurable outcomes and iterate based on real user
                data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="heading-2 mb-12">Experience</h2>
          <div className="space-y-12">
            {experience.map((job, index) => (
              <div
                key={index}
                className="grid md:grid-cols-4 gap-6 pb-12 border-b border-gray-100 last:border-0"
              >
                {/* Left - Meta */}
                <div className="md:col-span-1">
                  <p className="text-sm text-teal-600 font-medium">{job.period}</p>
                  <p className="text-sm text-gray-500">{job.location}</p>
                </div>

                {/* Right - Content */}
                <div className="md:col-span-3">
                  <h3 className="text-xl font-semibold text-navy-900 mb-1">
                    {job.role}
                  </h3>
                  <p className="text-gray-600 mb-4">{job.company}</p>
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  <ul className="space-y-2">
                    {job.highlights.map((highlight, hIndex) => (
                      <li
                        key={hIndex}
                        className="flex items-start gap-3 text-gray-600"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <h2 className="heading-2 mb-12">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillGroup, index) => (
              <div key={index}>
                <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-4">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill, sIndex) => (
                    <li key={sIndex} className="text-gray-600">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <h2 className="heading-2 mb-6">Let&apos;s Connect</h2>
          <p className="body-large mb-8 max-w-2xl mx-auto">
            I&apos;m currently open to senior product design roles focused on AI agent
            design and B2B enterprise products. If you&apos;re building something
            interesting, I&apos;d love to hear about it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:charuta0189@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-navy-900 rounded-lg hover:bg-navy-800 transition-colors"
            >
              Get in Touch
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-navy-900 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              View Resume
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
