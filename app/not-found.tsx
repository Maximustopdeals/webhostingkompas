import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[65dvh] flex-col justify-center py-20">
      <p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-strong">404, route niet gevonden</p>
      <h1 className="mt-5 max-w-3xl font-heading text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.03] tracking-[-0.055em] text-primary">Deze koers leidt nergens heen.</h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted">De pagina bestaat niet of is verplaatst. Ga terug naar de homepage of zoek in de kennisbank.</p>
      <div className="mt-8 flex flex-wrap gap-4"><ButtonLink href="/">Naar de homepage</ButtonLink><ButtonLink href="/kennisbank/" variant="secondary">Open de kennisbank</ButtonLink></div>
    </Container>
  );
}
