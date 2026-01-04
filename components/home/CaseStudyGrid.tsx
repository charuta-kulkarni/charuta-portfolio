import Link from "next/link";
import Image from "next/image";

interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  metric?: {
    value: string;
    label: string;
  };
  tags: string[];
  image: string;
  featured?: boolean;
}

const caseStudies: CaseStudy[] = [
  {
    slug: "ai-creative-agent",
    title: "AI Creative Agent",
    subtitle: "Treasure Data",
    description:
      "Designed an AI-powered creative agent that enables marketers to generate, iterate, and deploy personalized ad creatives at scale.",
    metric: {
      value: "60%",
      label: "Faster campaign creation",
    },
    tags: ["AI Agent Design", "B2B SaaS", "Marketing Automation"],
    image: "/images/case-studies/ai-creative-agent-hero.png",
    featured: true,
  },
  {
    slug: "agent-orchestration",
    title: "Agent Orchestration Platform",
    subtitle: "Treasure Data",
    description:
      "Led the UX design for a multi-agent orchestration system enabling enterprise customers to build custom AI workflows.",
    metric: {
      value: "40%",
      label: "Reduction in setup time",
    },
    tags: ["Agent Orchestration", "Enterprise AI", "Workflow Design"],
    image: "/images/case-studies/agent-orchestration-hero.png",
    featured: true,
  },
  {
    slug: "futurefund",
    title: "FutureFund",
    subtitle: "Financial Platform",
    description:
      "Designed a comprehensive fundraising platform that simplifies financial management for educational institutions.",
    tags: ["B2B SaaS", "Financial Services", "UX Research"],
    image: "/images/case-studies/futurefund-hero.png",
  },
  {
    slug: "simplre",
    title: "Simpl.RE",
    subtitle: "Real Estate Platform",
    description:
      "Streamlined the real estate approval process through user research and intuitive interface design.",
    tags: ["UX Research", "Real Estate", "Process Design"],
    image: "/images/case-studies/simplre-hero.png",
  },
];

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-study/${study.slug}`}
      className={`group block ${
        study.featured ? "md:col-span-2" : ""
      }`}
    >
      <article className="h-full bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
        {/* Image */}
        <div
          className={`relative overflow-hidden bg-gray-200 ${
            study.featured ? "aspect-[2/1]" : "aspect-[4/3]"
          }`}
        >
          {/* Placeholder for actual images */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-100 to-teal-100">
            <span className="text-gray-400 text-sm">
              {study.title} Preview
            </span>
          </div>
          {/* Uncomment when images are available
          <Image
            src={study.image}
            alt={study.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          */}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {study.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs font-medium bg-white text-gray-600 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title & Subtitle */}
          <p className="text-sm text-teal-600 font-medium mb-1">
            {study.subtitle}
          </p>
          <h3 className="text-xl md:text-2xl font-semibold text-navy-900 mb-3 group-hover:text-teal-600 transition-colors">
            {study.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-4 line-clamp-2">{study.description}</p>

          {/* Metric (for featured) */}
          {study.metric && study.featured && (
            <div className="flex items-baseline gap-2 pt-4 border-t border-gray-200">
              <span className="text-3xl font-bold text-teal-600">
                {study.metric.value}
              </span>
              <span className="text-sm text-gray-500">
                {study.metric.label}
              </span>
            </div>
          )}

          {/* Arrow */}
          <div className="flex items-center gap-2 mt-4 text-sm font-medium text-navy-900 group-hover:text-teal-600 transition-colors">
            View Case Study
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function CaseStudyGrid() {
  return (
    <section id="work" className="section-padding bg-white">
      <div className="container-wide">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="heading-2 mb-4">Selected Work</h2>
          <p className="body-large max-w-2xl">
            Case studies showcasing my expertise in AI agent design, enterprise
            UX, and transforming complex workflows into intuitive experiences.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}
