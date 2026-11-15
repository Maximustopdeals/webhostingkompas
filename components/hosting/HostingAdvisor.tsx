"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Answers = { website?: string; beheer?: string; groei?: string };

const questions = [
  {
    key: "website" as const,
    title: "Wat voor website heb je?",
    description: "Kies de omschrijving die het dichtst in de buurt komt.",
    options: [
      { value: "eenvoudig", label: "Bedrijfssite, portfolio of blog", detail: "Vooral informatie en contact, zonder complexe functies." },
      { value: "wordpress", label: "WordPress-website", detail: "Je werkt met WordPress, thema’s en plug-ins." },
      { value: "webshop", label: "Webshop", detail: "Bezoekers kunnen bestellen en betalen." },
      { value: "maatwerk", label: "Maatwerk of applicatie", detail: "Je hebt specifieke software of serverinstellingen nodig." },
    ],
  },
  {
    key: "beheer" as const,
    title: "Hoeveel technisch beheer wil je zelf doen?",
    description: "Denk aan updates, fouten oplossen en prestaties controleren.",
    options: [
      { value: "zelf", label: "Ik kan en wil dat zelf doen", detail: "Een goed basisplatform met duidelijke toegang is voldoende." },
      { value: "basis", label: "Alleen het dagelijkse beheer", detail: "Technische ondersteuning is welkom, maar niet voor alles." },
      { value: "uitbesteden", label: "Zoveel mogelijk uitbesteden", detail: "Ik wil duidelijke afspraken over beheer en support." },
    ],
  },
  {
    key: "groei" as const,
    title: "Wat verwacht je van de komende periode?",
    description: "Een inschatting is voldoende. Je kunt later altijd opnieuw kijken.",
    options: [
      { value: "stabiel", label: "De website blijft compact", detail: "Weinig nieuwe functies en een beheerste hoeveelheid verkeer." },
      { value: "groeit", label: "De website en het verkeer groeien", detail: "Opschalen en extra capaciteit worden belangrijker." },
      { value: "kritiek", label: "Beschikbaarheid is bedrijfskritiek", detail: "Uitval heeft direct grote gevolgen voor mijn organisatie." },
    ],
  },
];

function getAdvice(answers: Answers) {
  if (answers.website === "maatwerk" || answers.groei === "kritiek") {
    return {
      title: "Onderzoek managed VPS of specialistisch maatwerk",
      text: "Jouw situatie vraagt om meer dan een standaardpakket. Laat de applicatie, capaciteit, monitoring en beheerafspraken vooraf technisch beoordelen.",
      href: "/kennisbank/wat-is-vps-hosting/",
      label: "Lees meer over VPS-hosting",
    };
  }
  if (answers.website === "webshop") {
    return {
      title: "Kies hosting met ruimte voor dynamisch verkeer",
      text: "Voor een webshop zijn servercapaciteit, betrouwbare back-ups en deskundige ondersteuning belangrijk. Vergelijk managed WordPress- of WooCommerce-oplossingen en kijk verder dan opslag alleen.",
      href: "/wordpress-hosting/",
      label: "Bekijk WordPress-hosting",
    };
  }
  if (answers.beheer === "uitbesteden") {
    return {
      title: "Managed hosting verdient je aandacht",
      text: "Laat vooraf opschrijven welke updates, controles en herstelwerkzaamheden de provider uitvoert. Zo weet je welke verantwoordelijkheden bij jou blijven.",
      href: "/kennisbank/wat-is-managed-hosting/",
      label: "Lees meer over managed hosting",
    };
  }
  if (answers.website === "wordpress") {
    return {
      title: "Begin bij goede WordPress-webhosting",
      text: "Vergelijk actuele PHP-ondersteuning, caching, back-ups en een testomgeving. Bij een compacte website hoeft managed hosting niet noodzakelijk te zijn.",
      href: "/wordpress-hosting/",
      label: "Bekijk de WordPress-gids",
    };
  }
  return {
    title: "Een zorgvuldig gekozen shared hostingpakket is een logisch startpunt",
    text: "Voor een compacte website kun je beginnen met shared hosting. Controleer het aantal websites, e-mail, SSL, back-ups, het reguliere tarief en de mogelijkheid om later op te schalen.",
    href: "/webhosting/",
    label: "Lees de webhostinggids",
  };
}

export function HostingAdvisor() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const complete = step === questions.length;
  const question = questions[Math.min(step, questions.length - 1)];
  const selected = question ? answers[question.key] : undefined;
  const advice = complete ? getAdvice(answers) : null;

  function reset() {
    setAnswers({});
    setStep(0);
  }

  return (
    <div className="border-y border-line-strong bg-white py-7 sm:p-8 lg:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-primary">Praktische keuzehulp</p>
        <p className="text-sm text-muted">Stap {Math.min(step + 1, 4)} van 4</p>
      </div>
      <div className="mt-4 flex gap-2" aria-hidden="true">
        {[0, 1, 2, 3].map((index) => <span key={index} className={cn("h-1 flex-1", index <= step ? "bg-accent" : "bg-line")} />)}
      </div>
      {!complete ? (
        <div className="mt-8">
          <h2 className="font-heading text-2xl font-semibold tracking-[-0.035em] text-primary sm:text-3xl">{question.title}</h2>
          <p className="mt-2 text-muted">{question.description}</p>
          <div role="radiogroup" aria-label={question.title} className="mt-6 grid gap-3 md:grid-cols-2">
            {question.options.map((option) => {
              const active = selected === option.value;
              return (
                <button key={option.value} type="button" role="radio" aria-checked={active} onClick={() => setAnswers({ ...answers, [question.key]: option.value })} className={cn("min-h-24 cursor-pointer border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent", active ? "border-accent bg-green-soft" : "border-line-strong bg-white hover:border-primary")}>
                  <span className="flex items-start justify-between gap-3 font-heading font-bold text-primary">{option.label}{active ? <Check className="size-5 shrink-0 text-accent-strong" aria-hidden="true" /> : null}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted">{option.detail}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="inline-flex min-h-12 cursor-pointer items-center gap-2 px-3 font-heading text-sm font-bold text-primary hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40"><ArrowLeft className="size-4" aria-hidden="true" />Vorige</button>
            <button type="button" disabled={!selected} onClick={() => setStep(step + 1)} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 font-heading text-sm font-bold text-white hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40">{step === questions.length - 1 ? "Bekijk mijn vertrekpunt" : "Volgende"}<ArrowRight className="size-4" aria-hidden="true" /></button>
          </div>
        </div>
      ) : (
        <div className="mt-8" aria-live="polite">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-accent-strong">Jouw vertrekpunt</p>
          <h2 className="mt-3 max-w-2xl font-heading text-2xl font-semibold tracking-[-0.035em] text-primary sm:text-3xl">{advice?.title}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">{advice?.text}</p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">Dit is een algemene inhoudelijke richting, geen persoonlijke technische audit of provideruitsluitsel.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ButtonLink href={advice?.href ?? "/webhosting/"}>{advice?.label}</ButtonLink>
            <button type="button" onClick={reset} className="inline-flex min-h-12 cursor-pointer items-center gap-2 px-3 font-heading text-sm font-bold text-primary hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent"><RotateCcw className="size-4" aria-hidden="true" />Opnieuw beginnen</button>
          </div>
        </div>
      )}
    </div>
  );
}
