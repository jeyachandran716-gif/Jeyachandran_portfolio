import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#313D52] bg-[#1D2636] text-[#C8C0B2]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs sm:flex-row sm:items-center md:px-10">
        <p className="tabular-nums">
          © 2026 {PROFILE.name} · {PROFILE.location}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a href="#top" className="transition-colors hover:text-[#D4B082]">
            Back to top
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#D4B082]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#D4B082]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
