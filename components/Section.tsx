type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-6 lg:grid-cols-[0.85fr_2fr] lg:px-8">
        <div>
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase text-teal-300">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            {title}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
