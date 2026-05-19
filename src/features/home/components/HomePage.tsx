export function HomePage() {
  return (
    <>
      <div className="flex flex-col gap-4 py-10">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl leading-tight font-semibold md:text-5xl">
            Ideas, systems, and field notes for building better software.
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-7">
            Nam Notes collects practical writing on API design, frontend
            architecture, product engineering, and the habits that keep systems
            maintainable.
          </p>
        </div>
      </div>
    </>
  );
}
