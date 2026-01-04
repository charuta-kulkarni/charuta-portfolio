interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  overview: {
    role: string;
    team: string;
    timeline: string;
    tools: string[];
  };
  impactMetric: {
    value: string;
    label: string;
  };
}

export default function CaseStudyHero({
  title,
  subtitle,
  overview,
  impactMetric,
}: CaseStudyHeroProps) {
  return (
    <section className="pt-32 md:pt-40 pb-16 md:pb-24 bg-gradient-to-b from-navy-50 to-white">
      <div className="container-wide">
        {/* Title Section */}
        <div className="max-w-4xl mb-12">
          <h1 className="heading-1 mb-4">{title}</h1>
          <p className="body-large">{subtitle}</p>
        </div>

        {/* Overview Grid */}
        <div className="grid md:grid-cols-5 gap-8 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
          {/* Role */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Role
            </h3>
            <p className="text-navy-900 font-medium">{overview.role}</p>
          </div>

          {/* Team */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Team
            </h3>
            <p className="text-navy-900 font-medium">{overview.team}</p>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Timeline
            </h3>
            <p className="text-navy-900 font-medium">{overview.timeline}</p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Tools
            </h3>
            <p className="text-navy-900 font-medium">
              {overview.tools.join(", ")}
            </p>
          </div>

          {/* Impact Metric */}
          <div className="md:border-l md:border-gray-200 md:pl-8">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Impact
            </h3>
            <div>
              <span className="text-3xl font-bold text-teal-600">
                {impactMetric.value}
              </span>
              <p className="text-sm text-gray-600 mt-1">{impactMetric.label}</p>
            </div>
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div className="mt-12 aspect-video bg-gradient-to-br from-navy-100 to-teal-100 rounded-2xl flex items-center justify-center">
          <span className="text-gray-400">Hero image will be added</span>
        </div>
      </div>
    </section>
  );
}
