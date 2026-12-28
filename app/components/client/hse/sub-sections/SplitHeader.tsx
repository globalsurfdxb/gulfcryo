import type { ReactNode } from "react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";

type Props = {
  titleOne: string;
  titleTwo?: string;
  description?: string;
  align?: "start" | "center";
  lineColor?: string;
  lineSpacing?: string;
  actions?: ReactNode;
};

const SplitHeader = ({ titleOne, titleTwo, description, align = "start", lineColor = "border-[#1C1C1C4D]", lineSpacing = "my-30 lg:mb-50", actions }: Props) => (
  <>
    <div className="flex flex-col gap-30 md:flex-row md:items-end md:justify-between lg:block">
      <div className={`flex flex-col gap-30 lg:pb-[3px] lg:flex-row lg:justify-between lg:gap-50 ${align === "center" ? "lg:items-center" : "lg:items-start"}`}>
        <SectionTitle lightFirst={Boolean(titleTwo)} titleOne={titleOne} titleTwo={titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-[0.25em] md:text-60" />
        {description && (
          <Reveal index={1}>
            <p className="max-w-[608px] lg:max-xl:max-w-[460px] text-description text-text-color/60">{description}</p>
          </Reveal>
        )}
      </div>
      {actions && <Reveal index={2} className="shrink-0 lg:hidden">{actions}</Reveal>}
    </div>
    <hr className={`${lineSpacing} ${lineColor}`} />
  </>
);

export default SplitHeader;
