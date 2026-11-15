import { Container } from "./Container";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHero({
  title,
  intro,
  breadcrumbs,
  aside,
}: {
  title: string;
  intro: string;
  breadcrumbs: { name: string; href?: string }[];
  aside?: React.ReactNode;
}) {
  return (
    <header className="border-b border-line bg-canvas pb-14 pt-10 sm:pb-20 sm:pt-14">
      <Container>
        <Breadcrumbs items={breadcrumbs} />
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="max-w-4xl text-balance font-heading text-[clamp(2.45rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-primary">{title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{intro}</p>
          </div>
          {aside ? <div className="lg:col-span-4">{aside}</div> : null}
        </div>
      </Container>
    </header>
  );
}
