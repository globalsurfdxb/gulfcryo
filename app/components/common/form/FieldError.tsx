type Props = {
  id: string;
  message?: string;
  className?: string;
};

const FieldError = ({ id, message, className = "" }: Props) => (
  <p id={id} aria-live="polite" className={`mt-1.5 min-h-[1.5em] text-14 leading-[1.5] transition-opacity duration-200 ${message ? "opacity-100" : "opacity-0"} ${className}`}>
    {message}
  </p>
);

export default FieldError;
