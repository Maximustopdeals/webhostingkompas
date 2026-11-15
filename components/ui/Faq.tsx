import { Plus } from "lucide-react";

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line-strong">
      {items.map((item) => (
        <details key={item.question} className="faq group border-b border-line-strong">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 font-heading text-base font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-lg">
            <span>{item.question}</span>
            <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 pr-8 leading-7 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
