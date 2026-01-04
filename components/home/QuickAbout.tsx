import Link from "next/link";

const milestones = [
  {
    years: "2014-2023",
    title: "Architectural Design",
    description: "9 years designing physical spaces and urban environments",
  },
  {
    years: "2021-2023",
    title: "UX Transition",
    description: "Certifications, internships, and building product design skills",
  },
  {
    years: "2023-Present",
    title: "AI Agent Design",
    description: "Leading AI/agent UX at Treasure Data for enterprise marketing",
  },
];

export default function QuickAbout() {
  return (
    <section className="section-padding bg-navy-950 text-white">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              From Architecture to AI
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              My journey from designing physical spaces to digital experiences
              gives me a unique perspective on solving complex problems. I bring
              the same rigor of spatial design to crafting intuitive AI
              interactions.
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Today, I lead AI agent design at Treasure Data, helping enterprise
              customers transform their marketing workflows with intelligent
              automation.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-medium transition-colors"
            >
              Learn more about my journey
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
                  d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                />
              </svg>
            </Link>
          </div>

          {/* Right - Timeline */}
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.title}
                className="relative pl-8 border-l-2 border-teal-600/30"
              >
                {/* Dot */}
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-teal-600" />

                {/* Content */}
                <div>
                  <span className="text-sm text-teal-400 font-medium">
                    {milestone.years}
                  </span>
                  <h3 className="text-xl font-semibold mt-1 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-400">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
