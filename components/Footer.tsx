export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1e3a5f]/40 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold gradient-text">Davis.</span>
          <span>© {year} Davis Kuriakose. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="mailto:daviskuriakose.job@gmail.com"
            className="hover:text-blue-400 transition-colors"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/davis-kuriakose"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/davis-kuriakose"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            GitHub
          </a>
        </div>

        <p className="text-xs text-slate-600">
          Built with Next.js & Tailwind CSS · Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
