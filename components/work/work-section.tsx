export function WorkSection({
  id,
  kicker,
  title,
  children,
}: {
  id?: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-t border-border pt-12 scroll-mt-20 first:border-t-0 first:pt-0"
    >
      <div className="home-kicker">{kicker}</div>
      <h2 className="home-h2 text-3xl md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}
