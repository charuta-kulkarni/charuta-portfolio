import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resume | Charuta Kulkarni",
  description:
    "Senior UX Designer specializing in AI agent design for B2B enterprise products.",
};

export default function ResumePage() {
  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="container-narrow">
        {/* Header */}
        <div className="mb-12 pb-8 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">
                Charuta Kulkarni
              </h1>
              <p className="text-xl text-gray-600">
                Senior UX Designer • AI Agent Design
              </p>
            </div>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white bg-navy-900 rounded-lg hover:bg-navy-800 transition-colors w-fit"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              Download PDF
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-6 mt-6 text-sm text-gray-600">
            <a
              href="mailto:charuta0189@gmail.com"
              className="flex items-center gap-2 hover:text-teal-600 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              charuta0189@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/charuta-kulkarni"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-teal-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              San Francisco Bay Area
            </span>
          </div>
        </div>

        {/* Summary */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-navy-900 mb-4 uppercase tracking-wider">
            Summary
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Senior UX Designer with 10+ years of design experience, specializing in
            AI agent design for B2B enterprise products. Currently leading AI/Agent
            UX at Treasure Data, designing intelligent automation tools for
            enterprise marketers. Background in architectural design provides a
            unique perspective on spatial thinking and complex system design.
          </p>
        </section>

        {/* Experience */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-navy-900 mb-6 uppercase tracking-wider">
            Experience
          </h2>

          <div className="space-y-8">
            {/* Treasure Data */}
            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-lg font-semibold text-navy-900">
                  Senior Product Designer
                </h3>
                <span className="text-sm text-gray-500">2023 - Present</span>
              </div>
              <p className="text-teal-600 font-medium mb-3">
                Treasure Data • San Francisco Bay Area
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Lead AI/Agent UX design for enterprise marketing automation platform
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Designed AI Creative Agent, reducing campaign creation time by 60%
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Created multi-agent orchestration platform for custom AI workflows
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Established AI interaction design patterns and guidelines
                </li>
              </ul>
            </div>

            {/* Contract Work */}
            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-lg font-semibold text-navy-900">
                  Product Designer
                </h3>
                <span className="text-sm text-gray-500">2021 - 2023</span>
              </div>
              <p className="text-teal-600 font-medium mb-3">
                Various Startups (Contract) • San Francisco Bay Area
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  FutureFund: Redesigned donation flow, increasing completion by 35%
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Simpl.RE: Led UX research and design, reducing approval time by 50%
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Built expertise in B2B SaaS, fintech, and real estate domains
                </li>
              </ul>
            </div>

            {/* Architecture */}
            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-lg font-semibold text-navy-900">
                  Architectural Designer
                </h3>
                <span className="text-sm text-gray-500">2014 - 2021</span>
              </div>
              <p className="text-teal-600 font-medium mb-3">
                Various Architecture Firms • India & USA
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  9 years designing commercial, residential, and urban spaces
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Led project teams and cross-functional collaboration
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  Developed spatial thinking and systems design expertise
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-navy-900 mb-6 uppercase tracking-wider">
            Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">
                AI & Agent Design
              </h3>
              <p className="text-gray-600">
                AI Agent Interaction Design, Conversational UX, Multi-Agent
                Orchestration, Human-AI Collaboration Patterns
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">UX Design</h3>
              <p className="text-gray-600">
                User Research, Interaction Design, Information Architecture,
                Prototyping, Design Systems
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">Tools</h3>
              <p className="text-gray-600">
                Figma, FigJam, Maze, UserTesting, Amplitude, Mixpanel, Dovetail
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">
                Domain Expertise
              </h3>
              <p className="text-gray-600">
                B2B Enterprise SaaS, Marketing Automation, Customer Data Platforms,
                Ad Tech
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-navy-900 mb-6 uppercase tracking-wider">
            Education & Certifications
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-navy-900">
                Google UX Design Professional Certificate
              </h3>
              <p className="text-sm text-gray-500">Coursera • 2022</p>
            </div>
            <div>
              <h3 className="font-medium text-navy-900">
                Master of Architecture
              </h3>
              <p className="text-sm text-gray-500">University Name • 2014</p>
            </div>
          </div>
        </section>

        {/* Back link */}
        <div className="pt-8 border-t border-gray-200">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-navy-900 hover:text-teal-600 font-medium transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75"
              />
            </svg>
            Back to About
          </Link>
        </div>
      </div>
    </div>
  );
}
