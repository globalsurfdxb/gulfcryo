const BLOCK = "animate-pulse rounded-[10px] bg-[#F0F0F0] calm:animate-none";

const loading = () => {
  return (
    <section aria-busy="true" aria-label="Loading solution" className="pt-page pb-140">
      <div className="container">
        <div className="grid items-center gap-60 lg:grid-cols-[minmax(0,44%)_1fr]">
          <div className={`aspect-704/591 ${BLOCK}`} />
          <div>
            <div className={`h-[1.2em] w-1/2 section-title ${BLOCK}`} />
            <div className={`mt-3 h-[1.2em] w-4/5 section-title ${BLOCK}`} />
            <div className="mt-50 grid gap-3">
              {[100, 97, 99, 94, 70].map((width) => (
                <div key={width} style={{ width: `${width}%` }} className={`h-4 ${BLOCK}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default loading;
