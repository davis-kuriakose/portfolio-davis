const skillGroups = [
  {
    category: "Languages & Frameworks",
    icon: "⚡",
    color: "from-blue-600/20 to-blue-800/10",
    border: "border-blue-700/30",
    accent: "bg-blue-500/20 text-blue-300",
    skills: ["Java 21/17 (Expert)", "Spring Boot 3", "Node.js", "Kotlin", "Python", "PL/SQL"],
  },
  {
    category: "Cloud & Infrastructure",
    icon: "☁️",
    color: "from-cyan-600/20 to-cyan-900/10",
    border: "border-cyan-700/30",
    accent: "bg-cyan-500/20 text-cyan-300",
    skills: ["AWS (EKS, RDS, S3, SQS)", "Kubernetes", "Terraform", "Terragrunt", "Helm", "Docker"],
  },
  {
    category: "Messaging & Data",
    icon: "🗄️",
    color: "from-violet-600/20 to-violet-900/10",
    border: "border-violet-700/30",
    accent: "bg-violet-500/20 text-violet-300",
    skills: ["Kafka", "RabbitMQ", "MQTT", "PostgreSQL", "CouchDB", "Elasticsearch", "Redis"],
  },
  {
    category: "API & Architecture",
    icon: "🏗️",
    color: "from-emerald-600/20 to-emerald-900/10",
    border: "border-emerald-700/30",
    accent: "bg-emerald-500/20 text-emerald-300",
    skills: ["Microservices", "DDD", "Event-Driven Architecture", "REST", "gRPC", "Apigee", "Kong", "Traefik"],
  },
  {
    category: "DevOps & AI Tools",
    icon: "🛠️",
    color: "from-orange-600/20 to-orange-900/10",
    border: "border-orange-700/30",
    accent: "bg-orange-500/20 text-orange-300",
    skills: ["GitHub Actions", "Jenkins", "Prometheus", "Grafana", "Claude Code", "GitHub Copilot"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0a0f1e]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white section-underline">
            Technical Expertise
          </h2>
          <p className="mt-8 text-slate-400 max-w-xl">
            A broad stack refined over 13+ years, with deep focus on Java
            backend systems and cloud-native architecture.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className={`relative rounded-2xl bg-gradient-to-br ${group.color} border ${group.border} p-6 card-hover`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${group.accent}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
