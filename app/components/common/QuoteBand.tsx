import Image from "next/image";
import Reveal from "@/app/components/common/Reveal";
import ScrollFillText from "@/app/components/common/ScrollFillText";

const QuoteBand = ({ quote, fullWidth = false }: { quote: string; fullWidth?: boolean }) => {
  return (
    <section className="bg-cream-background py-80">
      <div className="container">
        <figure className="flex flex-col gap-30 md:flex-row md:items-start md:gap-x-60 min-[1900px]:gap-x-[65px] lg:pl-[76px]">
          <Reveal className="shrink-0">
            <span aria-hidden="true" className="flex size-[56px] items-center justify-center rounded-full bg-primary 3xl:size-[75px]">
              <Image src="/assets/icons/quote-white.svg" alt="" width={30} height={28} className="h-auto w-[22px] 3xl:w-[30px]" />
            </span>
          </Reveal>
          <Reveal index={1} className={fullWidth ? "min-w-0 flex-1" : "max-w-[1120px]"}>
            <blockquote>
              <ScrollFillText text={quote} className="font-museo-sans-100 text-50 leading-[1.1] tracking-[-0.01em]" />
            </blockquote>
          </Reveal>
        </figure>
      </div>
    </section>
  );
};

export default QuoteBand;
