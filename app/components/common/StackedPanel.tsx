import type { ReactNode } from "react";
import Image from "next/image";

type Props = {
  prefix: string;
  index: number;
  active: boolean;
  image?: string;
  imageAlt?: string;
  role?: "tabpanel" | "group";
  photoClassName?: string;
  children?: ReactNode;
};

const StackedPanel = ({ prefix, index, active, image, imageAlt = "", role = "tabpanel", photoClassName = "", children }: Props) => (
  <div
    id={`${prefix}-panel-${index}`}
    role={role}
    aria-labelledby={`${prefix}-tab-${index}`}
    className={`grid transition-[grid-template-rows,opacity,visibility] duration-600 ease-[cubic-bezier(0.65,0,0.35,1)] calm:transition-none lg:hidden ${active ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
  >
    <div className="min-h-0 overflow-hidden">
      {image && (
        <div className={`relative overflow-hidden rounded-[10px] ${photoClassName}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="100vw"
            className={`object-cover transition-[scale] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] calm:transition-none ${active ? "scale-100" : "scale-110"}`}
          />
        </div>
      )}
      {children}
    </div>
  </div>
);

export default StackedPanel;
