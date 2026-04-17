import LogoImage from "./LogoImage";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: avatar + info cards */}
          <div className="flex flex-col items-center md:items-start gap-6">
            {/* Avatar placeholder */}
            <div className="relative">
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-blue-800/50 to-violet-800/30 border border-[#1e3a5f] flex items-center justify-center shadow-xl">
                <span className="text-6xl font-bold text-blue-400">DK</span>
              </div>
              <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-green-500 border-2 border-[#020617] flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-green-300 animate-pulse" />
              </div>
            </div>

            {/* Quick info cards */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              {[
                { icon: "🇩🇪", label: "Location", value: "Berlin, Germany" },
                { icon: "🌍", label: "Languages", value: "EN, ML, HI, DE" },
                { icon: "💼", label: "Status", value: "Open to Offers" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#0d1b2e] border border-[#1e3a5f]/60 rounded-xl p-3 card-hover"
                >
                  <div className="text-lg mb-1">{item.icon}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">{item.label}</div>
                  <div className="text-xs text-slate-300 font-medium mt-0.5">{item.value}</div>
                </div>
              ))}
              {/* Education card with university logo */}
              <div className="bg-[#0d1b2e] border border-[#1e3a5f]/60 rounded-xl p-3 card-hover">
                <div className="mb-1">
                  <LogoImage
                    src="https://logo.clearbit.com/keralauniversity.ac.in"
                    alt="University of Kerala"
                    fallback="KU"
                    fallbackColor="bg-indigo-700"
                    size={28}
                  />
                </div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider">Education</div>
                <div className="text-xs text-slate-300 font-medium mt-0.5">B.Tech IT, Univ. of Kerala</div>
              </div>
            </div>
          </div>

          {/* Right: text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 section-underline">
              About Me
            </h2>
            <div className="mt-8 space-y-4 text-slate-400 leading-relaxed">
              <p>
                I&apos;m a <span className="text-white font-medium">Senior Software Engineer</span> with over
                13 years of experience designing and delivering high-availability distributed systems
                for the <span className="text-blue-400">Healthcare</span> and{" "}
                <span className="text-blue-400">Automotive</span> industries.
              </p>
              <p>
                Currently at <span className="text-white font-medium">Caresyntax GmbH</span> in Berlin,
                I architect mission-critical microservices using{" "}
                <span className="text-white font-medium">Java 21</span>,{" "}
                <span className="text-white font-medium">Spring Boot 3</span>, and{" "}
                <span className="text-white font-medium">AWS/Kubernetes</span> — systems that literally
                support surgical operations worldwide.
              </p>
              <p>
                I&apos;m passionate about <span className="text-white font-medium">Domain-Driven Design (DDD)</span>,
                event-driven architectures, and leveraging{" "}
                <span className="text-white font-medium">AI-augmented development workflows</span> (Claude Code,
                GitHub Copilot) to accelerate team velocity without compromising quality.
              </p>
              <p>
                Outside engineering, I&apos;m actively learning{" "}
                <span className="text-white font-medium">German (A2)</span> and enjoy exploring Berlin&apos;s
                vibrant tech community.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:daviskuriakose.job@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                daviskuriakose.job@gmail.com
              </a>
              <a
                href="https://github.com/davis-kuriakose"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1e3a5f] hover:border-blue-500/50 text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
