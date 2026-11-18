import { statsData } from "../data";
import CommonButton from "@/app/components/common/CommonButton";
import Reveal from "@/app/components/common/Reveal";

type Props = {
  data: typeof statsData;
};

const Stats = ({ data }: Props) => {
  const run = [...data.stats, ...data.stats];

  return (
    <section className="pb-140">
      <div className="container">
        <Reveal>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
                {run.map((stat, i) => (
                  <li key={`${stat.value}-${i}`} className="shrink-0 pr-140 min-[1900px]:pr-36.5">
                    <p className="hero-title leading-[100%] text-primary">{stat.value}</p>
                    <p className="mt-30 text-16 uppercase leading-[130%] tracking-[[0.0225em] text-text-color/60">
                      <span className="block font-museo-sans-300">{stat.label}</span>
                      <span className="block font-museo-sans-700">{stat.labelBold}</span>
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          {/* edge fades */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[clamp(60px,21.05vw,400px)] bg-[linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-[clamp(60px,21.05vw,400px)] bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)]"
          />
        </div>
        </Reveal>

        <Reveal index={1}>
          <div className="mt-60 flex justify-center">
            <CommonButton label={data.button.label} href={data.button.href} variant="outline-dark" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Stats;
