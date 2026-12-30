import { MARQUEE_ITEMS } from '../data/portfolioData';

export function MarqueeDivider() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y border-[#D8D3C9] bg-[#FFFFFF] py-4"
    >
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center whitespace-nowrap font-display text-sm font-medium tracking-tight text-[#1D2636] md:text-base"
          >
            <span className="px-6">{item}</span>
            <span className="text-[#9E7342]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
