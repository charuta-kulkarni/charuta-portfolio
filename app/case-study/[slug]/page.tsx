import { notFound } from "next/navigation";
import Link from "next/link";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import Section from "@/components/case-study/Section";
import MetricsCard from "@/components/case-study/MetricsCard";

interface CaseStudyData {
  title: string;
  subtitle: string;
  heroImage: string;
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
  sections: {
    id: string;
    title: string;
    content: string;
    images?: string[];
  }[];
}

const caseStudies: Record<string, CaseStudyData> = {
  "ai-creative-agent": {
    title: "AI Creative Agent",
    subtitle: "Empowering marketers to create personalized ad content at scale",
    heroImage: "/images/case-studies/ai-creative-agent-hero.png",
    overview: {
      role: "Lead Product Designer",
      team: "2 Engineers, 1 PM, 1 Data Scientist",
      timeline: "6 months",
      tools: ["Figma", "FigJam", "Maze", "Loom"],
    },
    impactMetric: {
      value: "60%",
      label: "Faster campaign creation",
    },
    sections: [
      {
        id: "context",
        title: "Context",
        content: `Treasure Data, an enterprise customer data platform, was pivoting its strategy to become AI-first. As part of this transformation, we needed to enable marketers to leverage AI agents for creative generation.

The challenge: Enterprise marketers were spending 40+ hours per campaign on creative production, limiting their ability to personalize at scale.`,
      },
      {
        id: "challenge",
        title: "The Challenge",
        content: `**Business Problem**
The company needed to demonstrate AI value to retain enterprise customers in an increasingly competitive CDP market.

**User Problem**
Marketing teams lacked the bandwidth to create personalized creatives for their segmented audiences, resulting in generic campaigns with lower engagement.

**Strategic Tensions**
- Speed to market vs. feature completeness
- AI autonomy vs. user control
- Enterprise customization vs. product simplicity`,
      },
      {
        id: "process",
        title: "Design Process",
        content: `**Research Phase**
I conducted 12 user interviews with enterprise marketers across retail, finance, and healthcare verticals. Key insights:

1. Users wanted AI assistance but feared losing creative control
2. Approval workflows were critical for enterprise compliance
3. Brand consistency was non-negotiable

**Design Exploration**
I explored three interaction paradigms:
- Prompt-first: Users describe what they want
- Template-first: Users select and customize
- Hybrid: AI suggests based on campaign goals

Through prototype testing, the hybrid approach showed 40% higher task completion rates.`,
      },
      {
        id: "solution",
        title: "Solution",
        content: `The final design featured a three-stage agent workflow:

**1. Brief Intake**
AI agent interviews the user about campaign goals, audience segments, and brand guidelines through a conversational interface.

**2. Creative Generation**
Agent generates multiple creative variations, explaining its reasoning for each choice. Users can provide feedback to refine outputs.

**3. Review & Deploy**
Built-in approval workflows with version history and audit trails for enterprise compliance.`,
      },
      {
        id: "impact",
        title: "Impact",
        content: `**Quantitative Results**
- 60% reduction in campaign creation time
- 3x increase in creative variations per campaign
- 45% improvement in click-through rates (personalization effect)

**Qualitative Feedback**
"This is the first AI tool that actually understands enterprise constraints." — Marketing Director, Fortune 500 Retailer

**Learnings**
1. Transparency in AI decision-making builds user trust
2. Enterprise users need clear boundaries on AI autonomy
3. Agent conversation design is fundamentally different from traditional UI`,
      },
    ],
  },
  "agent-orchestration": {
    title: "Agent Orchestration Platform",
    subtitle: "Enabling enterprises to build custom AI workflows",
    heroImage: "/images/case-studies/agent-orchestration-hero.png",
    overview: {
      role: "Lead Product Designer",
      team: "4 Engineers, 1 PM, 2 ML Engineers",
      timeline: "8 months",
      tools: ["Figma", "FigJam", "Dovetail", "Amplitude"],
    },
    impactMetric: {
      value: "40%",
      label: "Reduction in workflow setup time",
    },
    sections: [
      {
        id: "context",
        title: "Context",
        content: `As Treasure Data expanded its AI capabilities, enterprise customers needed the ability to orchestrate multiple AI agents working together — from data enrichment to audience segmentation to creative generation.

I led the design of a visual orchestration platform that made complex multi-agent workflows accessible to non-technical marketers.`,
      },
      {
        id: "challenge",
        title: "The Challenge",
        content: `**Business Problem**
Competitors were launching point-solution AI features. We needed a platform approach that could differentiate through customization and integration.

**User Problem**
Marketing operations teams understood their workflows but lacked the technical skills to implement AI automations.

**Strategic Tensions**
- Power vs. simplicity in workflow builder
- Pre-built templates vs. custom flexibility
- Real-time vs. batch processing paradigms`,
      },
      {
        id: "process",
        title: "Design Process",
        content: `**Discovery**
I mapped 15 enterprise customer workflows, identifying common patterns:
- Sequential agent chains (80% of use cases)
- Conditional branching (60%)
- Human-in-the-loop approvals (90%)

**Competitive Analysis**
Studied workflow tools (Zapier, n8n) and AI orchestration platforms (LangChain, CreW.ai) to understand interaction paradigms.

**Iterative Design**
- V1: Node-based visual builder (too complex)
- V2: Linear step builder with branching (sweet spot)
- V3: Added template library and real-time preview`,
      },
      {
        id: "solution",
        title: "Solution",
        content: `**Visual Workflow Builder**
A step-by-step interface where users can:
- Drag agents from a library
- Connect them with data flows
- Set conditions and triggers
- Preview results in real-time

**Template Gallery**
Pre-built workflows for common use cases:
- Lead scoring automation
- Content personalization
- Churn prediction & intervention

**Monitoring Dashboard**
Real-time visibility into agent performance, costs, and outcomes.`,
      },
      {
        id: "impact",
        title: "Impact",
        content: `**Quantitative Results**
- 40% faster workflow setup vs. custom implementation
- 85% of workflows created by non-technical users
- 25% increase in platform stickiness

**Qualitative Feedback**
"Finally, AI that works the way we work." — VP Marketing Operations, SaaS Company

**Learnings**
1. Visual abstractions can make AI accessible
2. Templates accelerate adoption but customization drives value
3. Monitoring and debugging are as important as building`,
      },
    ],
  },
  futurefund: {
    title: "FutureFund",
    subtitle: "Simplifying fundraising for educational institutions",
    heroImage: "/images/case-studies/futurefund-hero.png",
    overview: {
      role: "Product Designer",
      team: "3 Engineers, 1 PM",
      timeline: "4 months",
      tools: ["Figma", "Maze", "Hotjar"],
    },
    impactMetric: {
      value: "35%",
      label: "Increase in donation completion",
    },
    sections: [
      {
        id: "context",
        title: "Context",
        content: `FutureFund is a fundraising platform designed specifically for schools and educational nonprofits. I joined to redesign their donor experience and admin portal.

The platform handles everything from event ticketing to donation campaigns to volunteer coordination.`,
      },
      {
        id: "challenge",
        title: "The Challenge",
        content: `**Business Problem**
High cart abandonment rates during donation flows were limiting revenue growth.

**User Problem**
Donors found the checkout process confusing, especially when donating to multiple campaigns or purchasing event tickets.

**Constraints**
- Maintain backwards compatibility with existing integrations
- Support both one-time and recurring donations
- Handle complex tax receipt requirements`,
      },
      {
        id: "solution",
        title: "Solution",
        content: `**Streamlined Checkout**
Redesigned the donation flow to minimize friction:
- Single-page checkout with clear progress
- Smart defaults based on donation history
- One-click recurring donation setup

**Unified Cart**
Combined tickets, donations, and merchandise into a single cart experience with clear itemization.

**Admin Dashboard**
New reporting views for campaign managers to track performance and donor engagement.`,
      },
      {
        id: "impact",
        title: "Impact",
        content: `**Results**
- 35% increase in donation completion rate
- 50% reduction in support tickets about checkout
- 20% increase in recurring donor signups

**Key Learning**
Even in B2B platforms, consumer-grade UX expectations apply. Donors compare the experience to retail checkout, not other fundraising tools.`,
      },
    ],
  },
  simplre: {
    title: "Simpl.RE",
    subtitle: "Streamlining real estate approval processes",
    heroImage: "/images/case-studies/simplre-hero.png",
    overview: {
      role: "UX Researcher & Designer",
      team: "2 Engineers, 1 PM",
      timeline: "3 months",
      tools: ["Figma", "Miro", "UserTesting"],
    },
    impactMetric: {
      value: "50%",
      label: "Faster approval turnaround",
    },
    sections: [
      {
        id: "context",
        title: "Context",
        content: `Simpl.RE aimed to digitize the complex approval process for real estate developments — from permit applications to stakeholder reviews.

I led UX research and design for the applicant-facing experience.`,
      },
      {
        id: "challenge",
        title: "The Challenge",
        content: `**Business Problem**
Manual approval processes were causing project delays and regulatory compliance issues.

**User Problem**
Real estate developers struggled to track approval status across multiple agencies and requirements.

**Research Findings**
Through contextual inquiry with 8 developers, I identified:
- Average of 12 separate approval touchpoints per project
- 60% of delays caused by incomplete submissions
- Zero visibility into review progress`,
      },
      {
        id: "solution",
        title: "Solution",
        content: `**Smart Submission Wizard**
Guided application process that:
- Pre-validates document completeness
- Identifies missing requirements upfront
- Suggests similar approved applications as reference

**Real-Time Tracking**
Dashboard showing:
- Status of each approval stage
- Estimated completion times
- Required actions and deadlines

**Collaborative Review**
Enabled multiple stakeholders to provide feedback in a single interface, reducing back-and-forth.`,
      },
      {
        id: "impact",
        title: "Impact",
        content: `**Results**
- 50% faster approval turnaround
- 70% reduction in incomplete submissions
- 4.5/5 user satisfaction score

**Key Learning**
Process design is as important as interface design. The biggest wins came from restructuring the workflow, not just digitizing the existing process.`,
      },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies[slug];

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${caseStudy.title} | Charuta Kulkarni`,
    description: caseStudy.subtitle,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies[slug];

  if (!caseStudy) {
    notFound();
  }

  return (
    <article>
      {/* Hero */}
      <CaseStudyHero
        title={caseStudy.title}
        subtitle={caseStudy.subtitle}
        overview={caseStudy.overview}
        impactMetric={caseStudy.impactMetric}
      />

      {/* Content Sections */}
      <div className="container-narrow py-16 md:py-24">
        {caseStudy.sections.map((section, index) => (
          <Section
            key={section.id}
            title={section.title}
            content={section.content}
            isLast={index === caseStudy.sections.length - 1}
          />
        ))}

        {/* Back to Work */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <Link
            href="/#work"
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
            Back to all work
          </Link>
        </div>
      </div>
    </article>
  );
}
