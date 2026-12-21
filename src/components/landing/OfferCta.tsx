import { BookButton, WhatsAppButton } from "@/components/landing/BookButton";
import { Reveal } from "@/components/motion/reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BOOKING_URL } from "@/lib/config";

const steps = [
  "You pick a time.",
  "We spend 15 minutes on one workflow: who messages you, what they ask, and what a good reply is.",
  "You see a working demo of that workflow on the channel you actually use.",
];

export function OfferCta() {
  return (
    <section id="book" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-6 md:py-20">
        <Reveal lift>
          <Card className="relative gap-8 overflow-hidden rounded-2xl border border-inverse-border bg-inverse text-inverse-foreground shadow-sm ring-0">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-inverse-highlight" />
            <CardHeader className="gap-3">
              <p className="font-mono text-xs font-medium text-inverse-muted">
                A first step that does not ask you to buy
              </p>
              <CardTitle className="text-3xl font-semibold text-balance md:text-4xl">
                <h2>Free 15-minute automation audit. You leave with a blueprint for one agent.</h2>
              </CardTitle>
              <p className="max-w-2xl text-base leading-7 text-pretty text-inverse-muted md:text-lg md:leading-8">
                One channel. One job: sales, support, care, or reminders. We will say what the agent will answer, what it will book, and where a person still has to step in.
              </p>
            </CardHeader>
            <CardContent className="flex flex-col gap-8">
              <ol className="grid gap-4 md:grid-cols-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex flex-col gap-2">
                    <span className="font-mono text-sm text-inverse-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-6 text-pretty">{step}</p>
                  </li>
                ))}
              </ol>
              <div className="flex flex-col items-start gap-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <BookButton>Book a free audit</BookButton>
                  <WhatsAppButton hideWhenEmpty>Message us on WhatsApp</WhatsAppButton>
                </div>
                {BOOKING_URL === "#book" ? (
                  <p className="text-sm text-inverse-muted">[TODO: set BOOKING_URL]</p>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
