const certifications = [
  {
    title: "AWS Training & Certification",
    subtitle: "Certificate of Completion",
    issuer: "Amazon Web Services",
    date: "November 2020",
    credentialId: null,
    verifyUrl: "https://www.linkedin.com/in/davis-kuriakose",
    icon: "☁️",
    color: "from-orange-800/30 to-orange-900/10",
    border: "border-orange-700/30",
    badge: "bg-orange-500/20 text-orange-300",
  },
  {
    title: "AWS GameDay",
    subtitle: "Certificate of Achievement",
    issuer: "Amazon Web Services",
    date: "October 2020",
    credentialId: null,
    verifyUrl: "https://www.linkedin.com/in/davis-kuriakose",
    icon: "🎮",
    color: "from-yellow-800/30 to-yellow-900/10",
    border: "border-yellow-700/30",
    badge: "bg-yellow-500/20 text-yellow-300",
  },
  {
    title: "Neotys Certified Expert for NeoLoad",
    subtitle: "Performance Testing Certification",
    issuer: "Neotys",
    date: "April 2018",
    credentialId: null,
    verifyUrl: "https://www.linkedin.com/in/davis-kuriakose",
    icon: "⚡",
    color: "from-purple-800/30 to-purple-900/10",
    border: "border-purple-700/30",
    badge: "bg-purple-500/20 text-purple-300",
  },
  {
    title: "Java (Basic)",
    subtitle: "Skill Certification",
    issuer: "HackerRank",
    date: null,
    credentialId: "6fe14f42d53d",
    verifyUrl: "https://www.hackerrank.com/certificates/6fe14f42d53d",
    icon: "☕",
    color: "from-green-800/30 to-green-900/10",
    border: "border-green-700/30",
    badge: "bg-green-500/20 text-green-300",
  },
  {
    title: "SQL (Basic)",
    subtitle: "Skill Certification",
    issuer: "HackerRank",
    date: null,
    credentialId: "66d34ab57b75",
    verifyUrl: "https://www.hackerrank.com/certificates/66d34ab57b75",
    icon: "🗄️",
    color: "from-blue-800/30 to-blue-900/10",
    border: "border-blue-700/30",
    badge: "bg-blue-500/20 text-blue-300",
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
            Professional credentials in cloud infrastructure, performance
            testing, and core programming — verified via issuer platforms.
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

              <div className="flex-1">
                <h3 className="text-base font-semibold text-white leading-snug">{cert.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{cert.subtitle}</p>
                <p className="text-sm text-slate-400 mt-2">{cert.issuer}</p>
              </div>

              <div className="pt-3 border-t border-white/5">
                <div className="flex justify-between items-center text-xs text-slate-500 mb-3">
                  {cert.date && <span>Issued: {cert.date}</span>}
                  {cert.credentialId && (
                    <span className="font-mono truncate ml-auto">
                      ID: {cert.credentialId}
                    </span>
                  )}
                </div>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Verify credential
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
