import { questionMarquee } from "@/lib/content";

export function QuestionMarquee() {
  const items = [...questionMarquee, ...questionMarquee];

  return (
    <div className="question-marquee" aria-hidden="true">
      <div className="question-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
