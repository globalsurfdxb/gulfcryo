import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import type { SolutionExpertise } from "../types";

const Expertise = ({ data }: { data: SolutionExpertise }) => {
  return (
    <section className="pt-page">
      <div className="container">
        <div className="grid items-center gap-50 lg:gap-60 lg:grid-cols-[minmax(0,44%)_1fr]">
          <div>
            <SectionTitle as="h1" titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 lg:mt-50 text-description text-text-color/60">{data.description}</p>
            </Reveal>
          </div>

          <ClipReveal className="relative lg:order-first aspect-[704/591] w-full overflow-hidden rounded-[10px]">
            <ScrollZoomImage preload src={data.image} alt={data.imageAlt} sizes="(min-width: 1024px) 44vw, 100vw" />
          </ClipReveal>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
