import { Clock, MessageCircle, UserCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { promiseItems } from "@/lib/content";

const icons = [Clock, MessageCircle, UserCheck];

export function PromiseStrip() {
  return (
    <section className="promise-strip">
      <div className="container promise-inner">
        {promiseItems.map((item, index) => {
          const Icon = icons[index];
          return (
            <Reveal key={item} delay={index * 0.08}>
              <div>
                <Icon size={20} aria-hidden="true" />
                {item}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
