const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "Add your date",
    credentialId: "Add credential ID",
    icon: "☁️",
    color: "from-orange-800/30 to-orange-900/10",
    border: "border-orange-700/30",
    badge: "bg-orange-500/20 text-orange-300",
  },
  {
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation",
    date: "Add your date",
    credentialId: "Add credential ID",
    icon: "⚓",
    color: "from-blue-800/30 to-blue-900/10",
    border: "border-blue-700/30",
    badge: "bg-blue-500/20 text-blue-300",
  },
  {
    title: "Spring Professional Certification",
    issuer: "VMware / Broadcom",
    date: "Add your date",
    credentialId: "Add credential ID",
    icon: "🌱",
    color: "from-green-800/30 to-green-900/10",
    border: "border-green-700/30",
    badge: "bg-green-500/20 text-green-300",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 bg-[#0a0f1e]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white section-underline">
            Certifications
          </h2>
          <p className="mt-8 text-slate-400 max-w-xl">
            Professional credentials validating expertise in cloud, container orchestration,
            and enterprise Java development.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className={`relative rounded-2xl bg-gradient-to-br ${cert.color} border ${cert.border} p-6 card-hover flex flex-col gap-4`}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{cert.icon}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${cert.badge} font-medium`}>
                  Certified
                </span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white leading-snug">{cert.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{cert.issuer}</p>
              </div>
              <div className="mt-auto pt-3 border-t border-white/5 flex justify-between items-center text-xs text-slate-500">
                <span>{cert.date}</span>
                <span className="truncate ml-2">ID: {cert.credentialId}</span>
              </div>
            </div>
          ))}

          {/* Add cert card */}
          <div className="rounded-2xl border border-dashed border-[#1e3a5f] p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[180px] opacity-50">
            <div className="w-10 h-10 rounded-full border border-[#1e3a5f] flex items-center justify-center text-slate-500">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-xs text-slate-500">Add your certifications here</p>
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-600 text-center">
          * Update certification details in <code className="text-slate-500">components/Certifications.tsx</code>
        </p>
      </div>
    </section>
  );
}
