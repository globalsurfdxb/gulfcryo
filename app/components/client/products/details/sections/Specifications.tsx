import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";
import ClipReveal from "@/app/components/common/ClipReveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import type { SpecificationsData } from "../types";

const Specifications = ({ data }: { data: SpecificationsData }) => {
  return (
    <section className="bg-cream-background py-140">
      <div className="container">
        <div className="grid gap-50 lg:grid-cols-[minmax(0,753fr)_minmax(0,717fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-130 lg:gap-y-0">
          <div className="lg:row-start-2">
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description text-text-color/60">{data.description}</p>
            </Reveal>
          </div>

          <ClipReveal to="left" className="relative aspect-[717/576] w-full lg:col-start-2 lg:row-span-full lg:self-center overflow-hidden rounded-[10px]">
            <ScrollZoomImage src={data.image} alt={data.imageAlt} sizes="(min-width: 1900px) 717px, (min-width: 1024px) 38vw, 100vw" />
          </ClipReveal>

          <Reveal index={2} className="lg:row-start-3 lg:pt-[35px]">
            <CommonButton label={data.cta.label} href={data.cta.href} variant="outline-dark" direction="down" />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Specifications;
