type Props = {
  className?: string;
};

const ArrowIcon = ({ className = "" }: Props) => {
  return (
    <svg viewBox="0 0 25 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22.6538 12C20.1711 12.7323 18.2326 15.0419 17.618 18C18.4292 15.0419 21.2234 12.7323 24.5 12C21.2234 11.2677 18.4292 8.95806 17.618 6C18.2326 8.95806 20.1711 11.2677 22.6538 12ZM22.6538 12H0.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowIcon;
