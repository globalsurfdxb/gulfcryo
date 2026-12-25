import Reveal from "@/app/components/common/Reveal";
import CountUp from "@/app/components/common/CountUp";

export type StatCard = {
  value: number;
  suffix?: string;
  label: string;
};

const StatCards = ({ stats, className = "" }: { stats: StatCard[]; className?: string }) => (
  <ul className={`grid grid-cols-2 gap-[2px] lg:grid-cols-4 ${className}`}>
    {stats.map((stat, i) => (
      <li key={stat.label}>
        <Reveal index={i} className="flex h-[clamp(160px,11.35vw,218px)] min-[1900px]:h-[218px] flex-col justify-between rounded-[10px] bg-primary p-30 text-white transition-colors duration-400 hover:bg-secondary lg:pr-60 min-[1900px]:p-[35px] min-[1900px]:pr-60 calm:transition-none">
          <p className="font-museo-sans-300 text-90 leading-none">
            <CountUp value={stat.value} suffix={stat.suffix} />
            <span className="sr-only">
              {stat.value}
              {stat.suffix} {stat.label}
            </span>
          </p>
          <p aria-hidden="true" className="self-end text-right font-museo-sans-700 text-15 uppercase leading-[0.97] tracking-[0.02em] text-white/80">
            {stat.label}
          </p>
        </Reveal>
      </li>
    ))}
  </ul>
);

export default StatCards;
