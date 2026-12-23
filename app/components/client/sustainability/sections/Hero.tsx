import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import type { HeroData } from "../types";

const Hero = ({ data }: { data: HeroData }) => {
  return (
    <section className="pt-page">
      <div className="container">
        <Reveal>
          <div className="relative isolate flex aspect-[1600/653] min-h-[320px] items-end overflow-hidden rounded-[20px] p-30 md:p-70">
            <div className="absolute inset-0 -z-2">
              <ScrollZoomImage src={data.image} alt={data.imageAlt} sizes="(min-width: 1900px) 1600px, 100vw" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgba(0,0,0,0)_23.2%,#000000_120.37%)]" />
            <SectionTitle as="h1" light titleOne={data.titleOne} titleTwo={data.titleTwo} />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
