const loading = () => {
  return (
    <section aria-busy="true" aria-label="Loading product" className="pt-(--header-h)">
      <div className="aspect-[1920/728] min-h-[420px] w-full animate-pulse bg-[#2A2A2A] calm:animate-none" />
    </section>
  );
};

export default loading;
