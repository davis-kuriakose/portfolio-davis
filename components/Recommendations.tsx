const recommendations = [
  {
    name: "Add Recommender Name",
    title: "e.g. Engineering Manager at Caresyntax GmbH",
    avatar: "AM",
    color: "bg-blue-700",
    date: "Add date",
    text: "Paste your LinkedIn recommendation text here. Navigate to your LinkedIn profile → Recommendations section → copy the recommendation text and add it here.",
    linkedIn: "#",
  },
  {
    name: "Add Recommender Name",
    title: "e.g. Tech Lead at Nissan Digital",
    avatar: "TL",
    color: "bg-violet-700",
    date: "Add date",
    text: "Paste another LinkedIn recommendation here. You can have multiple recommendations to showcase different aspects of your expertise and working style.",
    linkedIn: "#",
  },
  {
    name: "Add Recommender Name",
    title: "e.g. Senior Architect at UST Global",
    avatar: "SA",
    color: "bg-teal-700",
    date: "Add date",
    text: "Add a third recommendation here. Consider including recommendations that highlight your technical leadership, communication skills, and impact on team performance.",
    linkedIn: "#",
  },
];

export default function Recommendations() {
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

        <div className="grid md:grid-cols-3 gap-6">
          {recommendations.map((rec, i) => (
            <div
              key={i}
              className="bg-[#0d1b2e] border border-[#1e3a5f]/60 rounded-2xl p-6 card-hover flex flex-col gap-5"
            >
              {/* Quote mark */}
              <svg
                className="w-8 h-8 text-blue-700/50"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-slate-400 text-sm leading-relaxed flex-1 italic">
                &ldquo;{rec.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-[#1e3a5f]/40">
                <div
                  className={`w-10 h-10 rounded-full ${rec.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {rec.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{rec.name}</p>
                  <p className="text-slate-500 text-xs truncate">{rec.title}</p>
                </div>
                <a
                  href={rec.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 transition-colors flex-shrink-0"
                  title="View on LinkedIn"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
              <p className="text-xs text-slate-600">{rec.date}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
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

        <p className="mt-4 text-xs text-slate-600 text-center">
          * Update recommendation text in <code className="text-slate-500">components/Recommendations.tsx</code>
        </p>
      </div>
    </section>
  );
}
