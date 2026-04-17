"use client";

import { useState, useEffect } from "react";

const recommendations = [
  {
    name: "Matt Wolfe",
    title: "Manager",
    avatar: "MW",
    color: "bg-blue-700",
    date: "23 March 2026",
    text: "It is my genuine pleasure to recommend Davis for any product / software engineering role. Having had the privilege of working with him for over three years, I can say with confidence that he is one of the most dedicated and capable engineers I have had the pleasure of managing. When Davis joined my team, he quickly proved to be a fast learner with a strong technical foundation. Over time, what truly set him apart was his remarkable growth into one of the most relied-upon, critical members of our team. Colleagues and stakeholders came to count on Davis not just for his technical expertise, but for his steadiness and unwavering commitment to seeing every challenge through to completion. Davis embodied a 'never stop until the job is done' mentality that is genuinely rare. Time and again, he went above and beyond - pushing through difficult problems, staying focused under pressure, and consistently delivering results that truly mattered to our customers. He at one point refactored a core backend service just weeks before launch because usage patterns changed and a central technology to the solution had a critical flaw. He worked through multiple weekends to get a proper solution in place. Ultimately the go-live was successful in large part due to his efforts. Beyond his technical contributions, Davis raised the bar for everyone around him. His perseverance was contagious, and his reliability gave the entire team a greater sense of confidence when tackling complex, high-stakes projects. I would recommend Davis without reservation to any team in need of a terrific engineer with the drive, skill, and perseverance to get the job done, no matter how difficult the challenge. It would be my honor to get to work with him again in the future.",
    linkedIn: "https://www.linkedin.com/in/davis-kuriakose",
  },
  {
    name: "John Ferreira",
    title: "Manager",
    avatar: "JF",
    color: "bg-violet-700",
    date: "12 January 2023",
    text: "I had the pleasure of working with Davis on implementing a real time database, and mobile app services/API layer in AWS for a new multitenant SaaS product. He quickly mastered and resolved our most difficult challenges and helped others on our team to succeed as well, thereby earning our trust and my highest recommendations for his work, work ethic and team leadership!.",
    linkedIn: "https://www.linkedin.com/in/davis-kuriakose",
  },
  {
    name: "Anusha Phalke",
    title: "Product Owner",
    avatar: "AP",
    color: "bg-yellow-700",
    date: "21 November 2022",
    text: "I had worked along with Davis on M&S projects in Nissan. He is highly dedicated towards his work. His commitment towards the delivery and the entire ownership of getting things done is highly commendable. He is a great asset to any team that he works with. I wish him great success throughout.",
    linkedIn: "https://www.linkedin.com/in/davis-kuriakose",
  },
  {
    name: "Arun Sasidharan",
    title: "Architect",
    avatar: "AS",
    color: "bg-green-700",
    date: "07 November 2022",
    text: "We worked together to build Omni-channel sales solution for Nissan Motor Corporation. The solution involves Integration with Social media, internal OEM systems and third party software's. Davis is an excellent Developer with extensive knowledge in Google Apigee, Java and AWS services. He create automated scripts to get rid off monotonous work which accelerated the automation first strategy within the engineering team.",
    linkedIn: "https://www.linkedin.com/in/davis-kuriakose",
  },
  {
    name: "Bipin Kumar",
    title: "Architect",
    avatar: "BK",
    color: "bg-indigo-700",
    date: "25 October 2022",
    text: "We worked together to build Omni-channel sales solution for Nissan Motor Corporation. The solution involves Integration with Social media, internal OEM systems and third party software's. Davis is an excellent Developer with extensive knowledge in Google Apigee, Java and AWS services. He create automated scripts to get rid off monotonous work which accelerated the automation first strategy within the engineering team.",
    linkedIn: "https://www.linkedin.com/in/davis-kuriakose",
  },
  {
    name: "Krishnadas Naina",
    title: "Software Engineer",
    avatar: "KN",
    color: "bg-cyan-700",
    date: "19 October 2022",
    text: "I worked with Davis as part of a team working on Nissan Europe projects. We were a mixture of employees and contractors working together after taking over the project responsibility from a contractor firm. Davis was a crucial part of the team due to his long experience in Java and was responsible for majority of the tickets in each sprint. He was trusted by the scrum master to act as the lead for the developers.",
    linkedIn: "https://www.linkedin.com/in/davis-kuriakose",
  },
];

export default function Recommendations() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selected !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  const rec = selected !== null ? recommendations[selected] : null;

  return (
    <section id="recommendations" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white section-underline">
            LinkedIn Recommendations
          </h2>
          <p className="mt-8 text-slate-400 max-w-xl">
            What colleagues and managers say about working with me.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {recommendations.map((r, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className="text-left bg-[#0d1b2e] border border-[#1e3a5f]/60 rounded-2xl p-5 hover:border-blue-500/50 hover:bg-[#0f1f38] transition-all group flex gap-4 items-start"
            >
              <div
                className={`w-11 h-11 rounded-full ${r.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5`}
              >
                {r.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-white text-sm font-semibold leading-tight">{r.name}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{r.title}</p>
                  </div>
                  {r.date && (
                    <span className="text-xs text-slate-600 flex-shrink-0 mt-0.5">{r.date}</span>
                  )}
                </div>

                <p className="text-slate-400 text-sm leading-relaxed italic line-clamp-2">
                  &ldquo;{r.text}&rdquo;
                </p>

                <span className="inline-flex items-center gap-1 mt-3 text-xs text-blue-500 group-hover:text-blue-400 transition-colors">
                  Read full recommendation
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.linkedin.com/in/davis-kuriakose"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            View all recommendations on LinkedIn
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>

      {/* Modal */}
      {rec && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Dialog */}
          <div
            className="relative bg-[#0d1b2e] border border-[#1e3a5f] rounded-2xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full ${rec.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {rec.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold">{rec.name}</p>
                  <p className="text-slate-400 text-sm">{rec.title}</p>
                  {rec.date && <p className="text-slate-500 text-xs mt-0.5">{rec.date}</p>}
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-slate-500 hover:text-white transition-colors flex-shrink-0 mt-1"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Quote */}
            <svg className="w-8 h-8 text-blue-700/50 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <p className="text-slate-300 text-sm leading-relaxed italic">
              &ldquo;{rec.text}&rdquo;
            </p>

            {/* Footer */}
            <div className="mt-6 pt-5 border-t border-[#1e3a5f]/40 flex items-center justify-between">
              <a
                href={rec.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                View on LinkedIn
              </a>
              <div className="flex items-center gap-3">
                {selected !== null && selected > 0 && (
                  <button
                    onClick={() => setSelected(selected - 1)}
                    className="text-slate-500 hover:text-slate-300 text-xs transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Prev
                  </button>
                )}
                {selected !== null && selected < recommendations.length - 1 && (
                  <button
                    onClick={() => setSelected(selected + 1)}
                    className="text-slate-500 hover:text-slate-300 text-xs transition-colors flex items-center gap-1"
                  >
                    Next
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
