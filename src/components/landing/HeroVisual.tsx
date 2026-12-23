import Image from "next/image";
import { Check, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="photo-wrap">
        <Image
          src="/assets/boutique-owner.webp"
          alt="Boutique owner smiling at her phone behind the shop counter"
          fill
          priority
          sizes="(max-width: 700px) 100vw, 50vw"
        />
        <p className="photo-caption">Less phone time. More shop time.</p>
      </div>
      <aside className="floating-chat" aria-label="Sample boutique assistant conversation">
        <div className="floating-chat-header">
          <span className="small-agent-icon" aria-hidden="true">
            <Sparkles size={16} />
          </span>
          <div>
            <strong>Your boutique assistant</strong>
            <span>Always ready to help</span>
          </div>
          <Sparkles size={16} aria-hidden="true" />
        </div>
        <p className="mini-message customer">Hi! Is the maroon saree available?</p>
        <p className="mini-message agent">
          Hi! Yes, it is ✨ Would you like to see the colours?
          <span>
            Just now
            <Check size={10} aria-hidden="true" />
          </span>
        </p>
      </aside>
      <p className="visual-label">
        <span className="label-rule" aria-hidden="true" />
        A sample of what your agent can do
      </p>
    </div>
  );
}
