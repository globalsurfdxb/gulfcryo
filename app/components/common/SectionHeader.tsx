import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";

type Props = {
  titleOne: string;
  titleTwo?: string;
  description?: string;
  as?: "h1" | "h2";
  lineColor?: string;
  lightFirst?: boolean;
};

const SectionHeader = ({ titleOne, titleTwo, description, as, lineColor = "border-[#1C1C1C1A]", lightFirst = Boolean(titleTwo) }: Props) => (
  <div className={`grid gap-30 border-b ${lineColor} pb-30 lg:flex lg:items-start justify-between lg:gap-x-60`}>
    <SectionTitle
      as={as}
      lightFirst={lightFirst}
      titleOne={titleOne}
      titleTwo={titleTwo}
      className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2"
    />
    {description && (
      <Reveal index={1}>
        <p className="text-description text-text-color/60 max-w-[52ch]">{description}</p>
      </Reveal>
    )}
  </div>
);

export default SectionHeader;
