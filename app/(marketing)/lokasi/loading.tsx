export default function LocationLoading() {
  return (
    <div className="bg-brand-canvas pb-20 pt-[calc(var(--header-height)+2rem)]">
      <div className="container-page">
        <div className="skeleton h-4 w-32 rounded-full" />
        <div className="skeleton mt-5 h-16 w-full max-w-3xl rounded-2xl" />
        <div className="skeleton mt-4 h-6 w-full max-w-xl rounded-xl" />
        <div className="mt-10 grid gap-5 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <div className="skeleton h-[26rem] sm:h-[30rem] rounded-[1.75rem]" />
          <div className="skeleton h-[26rem] sm:h-[30rem] rounded-[1.75rem]" />
        </div>
      </div>
    </div>
  );
}
