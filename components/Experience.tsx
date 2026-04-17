import LogoImage from "./LogoImage";

const experiences = [
  {
    company: "Caresyntax GmbH",
    location: "Berlin, Germany",
    role: "Senior Software Engineer",
    period: "Jan 2022 – Present",
    current: true,
    logo: "CS",
    logoUrl: "https://logo.clearbit.com/caresyntax.com",
    color: "bg-blue-700",
    bullets: [
      "Architected 5 mission-critical microservices using Java 21 and Spring Boot 3 with Domain-Driven Design (DDD) to modernise OR orchestration for global healthcare markets.",
      "Developed a CouchDB replication library supporting edge-to-cloud synchronisation, ensuring 99.9% data availability in low-connectivity hospital environments.",
      "Spearheaded IaC migration using Terragrunt & Helm, reducing deployment lead times by 40% and standardising CI/CD pipelines across edge and cloud environments.",
      "Resolved distributed deadlocks by diagnosing thread exhaustion (jstack/JVisualVM), re-architecting synchronous calls into an asynchronous model using RabbitMQ.",
    ],
    tags: ["Java 21", "Spring Boot 3", "DDD", "CouchDB", "RabbitMQ", "Kubernetes", "Terraform"],
  },
  {
    company: "Nissan Digital India LLP",
    location: "Trivandrum, India",
    role: "Senior Software Engineer",
    period: "Jun 2019 – Dec 2021",
    current: false,
    logo: "ND",
    logoUrl: "https://logo.clearbit.com/nissan.com",
    color: "bg-red-700",
    bullets: [
      "Engineered a high-throughput brand platform for 200+ markets handling 100k+ peak concurrent users via Spring Boot, AWS Auto-scaling, and Load Balancers.",
      "Designed Facebook-webhooks integration for 200+ global markets, driving a 35% increase in lead generation through automated data ingestion.",
      "Accelerated search performance using Elasticsearch and Redis — driving 25% increase in customer engagement via a 'Global Model Matchmaker' service.",
      "Automated Apigee configurations, saving 10 days of manual effort monthly and reducing defects by 27% through enhanced test coverage.",
    ],
    tags: ["Spring Boot", "AWS", "Elasticsearch", "Redis", "Apigee", "Facebook Webhooks"],
  },
  {
    company: "UST Global",
    location: "Trivandrum, India / Shanghai, China",
    role: "Senior Software Engineer",
    period: "Apr 2016 – Jun 2019",
    current: false,
    logo: "UG",
    logoUrl: "https://logo.clearbit.com/ust.com",
    color: "bg-green-700",
    bullets: [
      "Led a 6-month high-impact onsite mission in Shanghai, China as primary technical liaison for Carrefour's retail platform.",
      "Modernised the Hong Kong Immigration platform supporting 150M+ monthly transactions by revamping legacy systems to Spring Boot/REST architecture.",
      "Implemented a custom job scheduler (Quartz) and validation framework (Drools) for complex marriage registration and visa application logic.",
      "Enhanced Carrefour China's internal systems through SQL indexing and caching, improving application performance by 30%.",
    ],
    tags: ["Spring Boot", "REST", "Quartz", "Drools", "Oracle DB", "SQL Optimisation"],
  },
  {
    company: "IBS Software Services",
    location: "Trivandrum, India",
    role: "Senior Software Engineer",
    period: "Sep 2012 – Apr 2016",
    current: false,
    logo: "IB",
    logoUrl: "https://logo.clearbit.com/ibsplc.com",
    color: "bg-violet-700",
    bullets: [
      "Architected scalable backend for iLogistics SaaS, serving global energy leaders (Shell, BP, Chevron) managing logistics for 5,000+ active users.",
      "Modernised legacy modules by developing 20+ RESTful APIs, facilitating migration from monolithic to service-oriented architecture (SOA).",
      "Collaborated in a large-scale agile environment (50+ engineers) maintaining 99.9% system uptime for global oil & gas operations.",
    ],
    tags: ["Java EE", "EJB", "Struts", "Oracle DB", "REST APIs", "SOA"],
  },
  {
    company: "Focuz Innovations",
    location: "Cochin, India",
    role: "Software Engineer",
    period: "Mar 2010 – Sep 2012",
    current: false,
    logo: "FI",
    logoUrl: "https://logo.clearbit.com/focuz.in",
    color: "bg-teal-700",
    bullets: [
      "Digitalised high-security CRM for the Bureau of Indian Standards using Java and PostgreSQL to digitise citizen services for nationwide regulatory compliance.",
      "Designed a printing solution using Java libraries for high-volume POS operations across 150+ retail stores.",
    ],
    tags: ["Java", "PostgreSQL", "CRM"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white section-underline">
            Experience
          </h2>
          <p className="mt-8 text-slate-400">
            13+ years across Healthcare, Automotive, Retail, Government and Energy sectors.
          </p>
        </div>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-blue-800/50 to-transparent hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.company} className="relative flex gap-6 md:gap-10">
                {/* Logo bubble */}
                <div className="relative z-10 flex-shrink-0 hidden md:flex">
                  <LogoImage
                    src={exp.logoUrl}
                    alt={exp.company}
                    fallback={exp.logo}
                    fallbackColor={exp.color}
                  />
                </div>

                {/* Card */}
                <div className="flex-1 bg-[#0d1b2e] border border-[#1e3a5f]/60 rounded-2xl p-6 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-blue-400 font-medium text-sm">{exp.company}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-500 text-sm">{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-green-900/50 border border-green-700/50 text-green-400 text-xs font-medium">
                          Current
                        </span>
                      )}
                      <span className="text-slate-500 text-sm">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2 text-slate-400 text-sm leading-relaxed">
                        <span className="text-blue-500 mt-1.5 flex-shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-[#0a0f1e] border border-[#1e3a5f] text-slate-400 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
