type Props = {
  html: string;
  className?: string;
};

const PROSE = [
  "[&>*+*]:mt-20",
  "[&_p]:text-description [&_p]:text-text-color/60",
  "[&_li]:text-description [&_li]:text-text-color/60",
  "[&_ul]:list-disc [&_ol]:list-decimal [&_ul,&_ol]:pl-[1.2em] [&_li+li]:mt-2",
  "[&_h2,&_h3]:text-subtitle [&_h2,&_h3]:uppercase [&_h2,&_h3]:text-primary",
  "[&>h2]:mt-30 [&>h3]:mt-30 [&>h2+*]:mt-30 [&>h3+*]:mt-30 [&>:first-child]:mt-0",
  "[&_strong]:font-museo-sans-500 [&_strong]:text-text-color",
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-secondary",
].join(" ");

const RichText = ({ html, className = "" }: Props) => (
  <div className={`${PROSE} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
);

export default RichText;
