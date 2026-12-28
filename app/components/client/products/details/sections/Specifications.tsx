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
        <div className="grid items-center gap-50 lg:grid-cols-[minmax(0,753fr)_minmax(0,717fr)] lg:gap-x-130">
          <div>
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description text-text-color/60">{data.description}</p>
            </Reveal>
            <Reveal index={2}>
              <CommonButton label={data.cta.label} href={data.cta.href} variant="outline-dark" direction="down" className="mt-[35px]" />
            </Reveal>
          </div>

          <ClipReveal to="left" className="relative aspect-[717/576] w-full overflow-hidden rounded-[10px]">
            <ScrollZoomImage src={data.image} alt={data.imageAlt} sizes="(min-width: 1900px) 717px, (min-width: 1024px) 38vw, 100vw" />
          </ClipReveal>
        </div>
      </div>
    </section>
  );
};

export default Specifications;
