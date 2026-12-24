import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";

type Props = {
  titleOne: string;
  titleTwo?: string;
  description?: string;
  align?: "start" | "center";
  lineColor?: string;
  lineSpacing?: string;
};

const SplitHeader = ({ titleOne, titleTwo, description, align = "start", lineColor = "border-[#1C1C1C4D]", lineSpacing = "mt-30 mb-50" }: Props) => (
  <>
    <div className={`flex flex-col gap-20 pb-[3px] md:flex-row md:justify-between md:gap-60 ${align === "center" ? "md:items-center" : "md:items-start"}`}>
      <SectionTitle lightFirst={Boolean(titleTwo)} titleOne={titleOne} titleTwo={titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-[0.25em] md:text-60" />
      {description && (
        <Reveal index={1}>
          <p className="max-w-[608px] text-description text-text-color/60">{description}</p>
        </Reveal>
      )}
    </div>
    <hr className={`${lineSpacing} ${lineColor}`} />
  </>
);

export default SplitHeader;
