import { Mail } from 'lucide-react';
import { HERO_SUMMARY_ITEMS } from '../data/portfolioData';

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:px-10 md:pt-20 md:pb-24">
      {/* Clean full-width editorial hero */}
      <div className="max-w-4xl space-y-8">
        <div className="space-y-5">
          <h1
            className="font-display font-bold tracking-tight leading-[1.03]"
            style={{
              fontSize: 'clamp(2.9rem, 6vw, 5rem)',
              textWrap: 'balance',
            }}
          >
            <span className="block text-[#1D2636]">Designing the</span>
            <span className="block text-[#9E7342]">Digital Future.</span>
          </h1>

          <div className="space-y-1">
            <p className="font-display text-xl font-bold tracking-wide text-[#1D2636] md:text-2xl">
              JEYACHANDRAN K
            </p>
            <p className="text-sm font-medium text-[#555F6E] md:text-base">
              <span>BCA Student</span>
              <span aria-hidden="true" className="mx-2 text-[#B8B1A5]">|</span>
              <span>Front-End Developer</span>
            </p>
          </div>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-[#555F6E] md:text-xl">
          Turning curiosity into knowledge, ideas into innovation, and creativity into
          meaningful digital experiences.
        </p>

        <div className="pt-2">
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#8A6132] px-6 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#734F27]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Get in Touch</span>
          </a>
        </div>
      </div>

      {/* Full-width summary strip below */}
      <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#D8D3C9] py-7 md:mt-20 md:grid-cols-4 md:gap-x-10">
        {HERO_SUMMARY_ITEMS.map((item) => (
          <div key={item.label} className="space-y-1">
            <dt className="text-xs font-medium text-[#636C79]">{item.label}</dt>
            <dd className="font-display text-base font-semibold tracking-tight text-[#1D2636] md:text-lg tabular-nums">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
