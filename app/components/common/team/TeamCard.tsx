import Image from "next/image";
import type { TeamMember } from "./types";

type Props = TeamMember & {
  active: boolean;
  onActivate: () => void;
};

const EASE = "duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] calm:transition-none";

const TeamCard = ({ name, role, text, image, linkedin, active, onActivate }: Props) => {
  return (
    <div
      onPointerEnter={onActivate}
      onClick={onActivate}
      onFocus={onActivate}
      className="relative aspect-393/425 text-white"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-[10px] bg-[linear-gradient(180.78deg,rgba(255,255,255,0.0567)_7.85%,rgba(230,234,240,0.1205)_19.04%,rgba(205,213,225,0.1843)_30.22%,rgba(180,192,210,0.2481)_41.41%,rgba(154,172,196,0.3118)_52.59%,rgba(129,151,181,0.3756)_63.78%,rgba(104,130,166,0.4394)_74.96%,rgba(79,109,151,0.5032)_86.14%,rgba(54,88,136,0.567)_97.33%)]" />
      <span aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-[10px] border transition-colors ${EASE} ${active ? "border-primary" : "border-primary/11"}`} />

      <div className="absolute inset-0 [clip-path:inset(-20%_0_0_0_round_10px)]">
        <div className="absolute bottom-0 left-1/2 aspect-487/709 w-[82.49%] -translate-x-1/2">
          <Image src={image} alt={name} fill sizes="(min-width: 1900px) 325px, (min-width: 1280px) 18vw, (min-width: 768px) 30vw, 70vw" className="object-contain object-bottom" />
        </div>
      </div>

      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[59.06%] rounded-b-[10px] bg-linear-to-b from-primary/0 to-primary" />

      <div className="absolute inset-x-0 bottom-0 overflow-hidden rounded-t-[20px] rounded-b-[10px]">
        <span aria-hidden="true" className={`absolute inset-0 bg-primary transition-opacity ${EASE} ${active ? "opacity-100" : "opacity-0"}`} />
        <div className="relative px-[38px] py-[34px]">
          <h4 className="pr-[68px] font-museo-sans-300 text-24 leading-[1.3]">{name}</h4>
          <p className="text-description text-white/50">{role}</p>
          <div className={`grid transition-[grid-template-rows,opacity] ${EASE} ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <div className="overflow-hidden">
              <p className="pt-20 text-16 leading-[1.25] text-white/70">{text}</p>
            </div>
          </div>
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on LinkedIn`}
              className={`absolute top-[34px] right-[38px] flex size-10 items-center justify-center rounded-full bg-white transition-[opacity,scale] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white 3xl:size-[52px] ${EASE} ${active ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"}`}
            >
              <Image src="/assets/images/leadership/linkedin.svg" alt="" width={22} height={21} className="w-4.5 3xl:w-[22px]" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
