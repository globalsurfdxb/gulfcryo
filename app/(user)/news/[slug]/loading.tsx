const BLOCK = "animate-pulse rounded-[10px] bg-[#F0F0F0] calm:animate-none";

const loading = () => {
  return (
    <section aria-busy="true" aria-label="Loading article" className="pt-page pb-140">
      <div className="container">
        <div className="flex items-end justify-between gap-60 border-b border-[#1C1C1C4D] pb-30">
          <div className={`h-[1.2em] w-3/5 section-title ${BLOCK}`} />
          <div className={`hidden h-[31px] w-[156px] md:block ${BLOCK}`} />
        </div>

        <div className="mt-80 grid gap-y-80 lg:grid-cols-[minmax(0,1174fr)_minmax(0,427fr)] min-[1900px]:grid-cols-[1174px_minmax(0,1fr)]">
          <div className="lg:pr-60">
            <div className={`aspect-1114/594 ${BLOCK}`} />
            <div className="mt-40 grid gap-3">
              {[100, 96, 98, 72].map((width) => (
                <div key={width} style={{ width: `${width}%` }} className={`h-4 ${BLOCK}`} />
              ))}
            </div>
          </div>

          <div className="border-t border-[#0000004D] pt-80 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-60">
            <div className={`h-[39px] w-1/2 ${BLOCK}`} />
            <div className="mt-40 grid gap-x-6 gap-y-40 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`aspect-366/298 ${BLOCK}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default loading;
