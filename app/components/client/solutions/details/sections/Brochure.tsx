import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import CommonButton from "@/app/components/common/CommonButton";
import type { SolutionBrochure } from "../types";

const Brochure = ({ data }: { data: SolutionBrochure }) => {
  return (
    <section className="bg-cream-background py-140">
      <div className="container">
        <div className="grid items-center gap-50 lg:grid-cols-[minmax(0,642fr)_minmax(0,847fr)] lg:gap-x-[110px] min-[1900px]:gap-x-[111px]">
          <ClipReveal className="relative aspect-[642/384] w-full overflow-hidden rounded-[10px]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1900px) 642px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </ClipReveal>

          <div>
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description text-text-color/60">{data.description}</p>
            </Reveal>
            <Reveal index={2}>
              <CommonButton label={data.cta.label} href={data.cta.href} variant="outline-dark" direction="down" className="mt-30 lg:mt-50" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brochure;
