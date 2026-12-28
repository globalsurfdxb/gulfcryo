import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import type { ApplicationsData } from "../types";

const Applications = ({ data }: { data: ApplicationsData }) => {
  return (
    <section className="pt-140">
      <div className="container">
        <SectionTitle titleOne={data.title} />

        <div className="mt-30 lg:mt-50 grid auto-rows-fr gap-x-2.5 sm:gap-x-[26px] gap-y-40 sm:grid-cols-2 lg:grid-cols-3 max-sm:-mx-[16px] max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-[16px] max-sm:auto-cols-[83%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:px-[16px] max-sm:scrollbar-hide">
          {data.items.map((item, i) => (
            <Reveal key={item.title} index={i % 3} className="h-full max-sm:snap-start">
              <article className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-cream-background transition-colors duration-500 hover:bg-primary calm:transition-none">
                <div className="flex-1 px-30 pt-40 pb-30">
                  <div className="flex items-center gap-20">
                    <Image
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      width={32}
                      height={32}
                      className="size-[32px] shrink-0 transition-[filter] duration-500 group-hover:brightness-0 group-hover:invert calm:transition-none"
                    />
                    <h3 className="font-museo-sans-500 text-24 uppercase min-[1900px]:whitespace-nowrap leading-[1.3] tracking-[0.015em] text-text-color transition-colors duration-500 group-hover:text-white calm:transition-none">
                      {item.title}
                    </h3>
                  </div>
                  <hr className="my-20 border-[#1C1C1C33] transition-colors duration-500 group-hover:border-white/20 calm:transition-none" />
                  <p className="text-description text-text-color/60 transition-colors duration-500 group-hover:text-white calm:transition-none">
                    {item.description}
                  </p>
                </div>

                <div className="relative aspect-[516/291] overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1900px) 516px, (min-width: 1024px) 27vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(123.96deg,rgba(0,0,0,0)_2.04%,rgba(0,0,0,0.6)_97.12%)]" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Applications;
