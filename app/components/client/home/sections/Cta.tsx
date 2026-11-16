import Image from "next/image";
import { ctaData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import CommonButton from "@/app/components/common/CommonButton";

type Props = {
  data: typeof ctaData;
};

const Cta = ({ data }: Props) => {
  return (
    <section className="relative isolate overflow-hidden py-180">
      <Image src={data.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />

      {/* Figma overlay; its CSS export lists layers bottom-first, so the order is reversed here (first CSS background paints on top) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(259.14deg,rgba(54,89,137,0)_48.93%,rgba(19,41,66,0.8)_95.96%),linear-gradient(0deg,rgba(0,0,0,0.6),rgba(0,0,0,0.6))]"
      />

      {/* decorative shape pinned to the right edge, as tall as the section */}
      <Image
        src={data.shape}
        alt=""
        aria-hidden="true"
        width={686}
        height={691}
        className="pointer-events-none absolute top-0 right-0 -z-10 h-full w-auto max-w-none"
      />

      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} light />
        <p className="mt-50 text-description text-white/80">{data.description}</p>
        <div className="mt-50 flex flex-wrap gap-2.5">
          {data.buttons.map((button) => (
            <CommonButton key={button.label} label={button.label} href={button.href} variant="outline" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cta;
