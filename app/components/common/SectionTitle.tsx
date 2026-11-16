type Props = {
  titleOne: string;
  titleTwo?: string;
  // white text, for titles over dark backgrounds
  light?: boolean;
  className?: string;
};

// line one bold (section-title), line two thin (section-title-2)
const SectionTitle = ({ titleOne, titleTwo, light = false, className = "" }: Props) => {
  return (
    <h2 className={`flex flex-col gap-2 uppercase ${light ? "text-white" : "text-text-color"} ${className}`}>
      <span className="section-title">{titleOne}</span>
      {titleTwo && <span className="section-title-2">{titleTwo}</span>}
    </h2>
  );
};

export default SectionTitle;
