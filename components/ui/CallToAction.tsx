import { Container } from "./Container";
import { ButtonLink } from "./Button";

export function CallToAction({
  title = "Welke hosting past bij jouw website?",
  text = "Beantwoord drie praktische vragen en krijg een helder vertrekpunt. Geen scoreverkoop, wel een passende volgende stap.",
  href = "/hosting-vergelijken/#keuzehulp",
  label = "Start de keuzehulp",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-primary py-14 text-white sm:py-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="max-w-3xl text-balance font-heading text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.045em]">{title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-100">{text}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right"><ButtonLink href={href} variant="light">{label}</ButtonLink></div>
        </div>
      </Container>
    </section>
  );
}
