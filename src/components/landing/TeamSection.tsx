import {
  IndianRupeeIcon,
  PackageIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const team: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "The Shop Keeper",
    icon: ShoppingBagIcon,
    body: "Knows every saree, size and price by heart. Shows new arrivals before she even asks.",
  },
  {
    title: "The Cashier",
    icon: IndianRupeeIcon,
    body: "Sends the pay link the moment she says yes. Nudges her gently, never pushily.",
  },
  {
    title: "The Pickup Buddy",
    icon: PackageIcon,
    body: "“Your blouse is ready” goes out on time, every time. Alterations and pickups, never forgotten.",
  },
  {
    title: "You’re still the owner",
    icon: ShieldCheckIcon,
    body: "Every chat in front of you. Jump in whenever you want. Set up with your own photos in a day.",
  },
];

export function TeamSection() {
  return (
    <section id="team" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-6 md:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold">Your team that never sleeps</h2>
        </Reveal>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {team.map((member, index) => {
            const Icon = member.icon;
            return (
              <Reveal key={member.title} delay={index * 0.05} lift>
                <article className="flex h-full gap-3 rounded-[14px] bg-card p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-maroon-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold">{member.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{member.body}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
