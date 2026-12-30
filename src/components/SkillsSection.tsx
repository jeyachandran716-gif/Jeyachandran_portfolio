import {
  BarChart3,
  Brain,
  Code2,
  Database,
  TerminalSquare,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

const GROUP_ICONS: Record<SkillGroup['icon'], typeof Code2> = {
  web: Code2,
  languages: TerminalSquare,
  database: Database,
  cs: Brain,
  analytics: BarChart3,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <h2
          className="font-display text-3xl font-bold tracking-tight text-[#1D2636] md:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Technical Skills
        </h2>
        <p className="font-display text-xl font-semibold leading-snug text-[#845C2E] md:text-2xl">
          Learning Technologies, Creating Possibilities.
        </p>
      </div>

      {/* Original 6-group horizontal layout */}
      <div className="mt-12 border-t border-[#D8D3C9]">
        {SKILL_GROUPS.map((group) => {
          const Icon = GROUP_ICONS[group.icon];
          return (
            <div
              key={group.index}
              className="group grid grid-cols-1 gap-3 border-b border-[#D8D3C9] py-6 transition-colors duration-200 hover:bg-[#FFFFFF] md:grid-cols-12 md:items-center md:gap-6 md:px-4"
            >
              <div className="flex items-center gap-3.5 md:col-span-6">
                <Icon
                  className="h-5 w-5 shrink-0 text-[#845C2E]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#1D2636] transition-colors duration-200 group-hover:text-[#845C2E] md:text-xl">
                  <span className="mr-2 font-mono text-base font-medium text-[#845C2E] tabular-nums">
                    {group.index}.
                  </span>
                  {group.title}
                </h3>
              </div>

              <div className="pl-8 md:col-span-6 md:pl-0">
                <p
                  className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium md:text-base ${
                    group.accent ? 'text-[#845C2E]' : 'text-[#555F6E]'
                  }`}
                >
                  {group.skills.map((skill, idx) => (
                    <span key={skill} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                      <span>{skill}</span>
                      {idx < group.skills.length - 1 && (
                        <span aria-hidden="true" className="text-[#C8C0B2]">·</span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
