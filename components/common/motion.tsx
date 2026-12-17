import type { CSSProperties, ElementType, ReactNode } from "react";

/** Props that make an element fade in when it scrolls into view (WOW.js `fadeInUp` style). */
export function reveal(delay = 0, effect: "up" | "left" | "right" | "zoom" = "up") {
  return { "data-reveal": effect, style: { "--delay": `${delay}ms` } as CSSProperties };
}

/**
 * Heading whose letters rise into place when scrolled into view, like Codera's
 * `heading-animation`. A trailing full stop is replaced by an orange dot.
 */
export function SplitTitle({ text, as: Tag = "h2", className = "", dot = true }: {
  text: string; as?: ElementType; className?: string; dot?: boolean;
}) {
  const clean = text.replace(/\.$/, "");
  const words = clean.split(" ");
  let index = 0;
  return (
    <Tag className={`qt-split ${className}`} data-reveal="split">
      <span className="qt-sr">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex}>
            <span className="qt-split-word">
              {[...word].map((char, charIndex) => (
                <span key={charIndex} className="qt-split-char" style={{ "--i": index++ } as CSSProperties}>{char}</span>
              ))}
              {dot && wordIndex === words.length - 1 && !/[?!]$/.test(clean) && (
                <span className="qt-split-char qt-dot" style={{ "--i": index++ } as CSSProperties}>.</span>
              )}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/** Rolling-digit counter (Codera's odometer). Shows the final value when scripts or motion are off. */
export function Odometer({ value, suffix = "", className = "" }: { value: number; suffix?: ReactNode; className?: string }) {
  return (
    <span className={`qt-odometer ${className}`} data-reveal="count">
      <span className="qt-sr">{value}{typeof suffix === "string" ? suffix : ""}</span>
      <span aria-hidden="true" className="qt-odo-digits">
        {String(value).split("").map((digit, index) => (
          <span key={index} className="qt-odo-digit" style={{ "--n": Number(digit), "--delay": `${index * 90}ms` } as CSSProperties}>
            <span className="qt-odo-ribbon">
              {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
            </span>
          </span>
        ))}
      </span>
      {suffix && <span aria-hidden="true" className="qt-odo-suffix">{suffix}</span>}
    </span>
  );
}

/** Sub-title with the spinning asterisk (title-style01). */
export function Eyebrow({ children, light = false, plain = false }: { children: ReactNode; light?: boolean; plain?: boolean }) {
  if (plain) return <span className="qt-eyebrow-plain">{children}</span>;
  return (
    <div className={`qt-eyebrow ${light ? "is-light" : ""}`}>
      <span className="qt-asterisk" aria-hidden="true">✱</span>
      <span>{children}</span>
    </div>
  );
}

/** Text that circles a centre mark (banner-text rotating). */
export function RotatingBadge({ text, children, className = "", id = "qt-circle-path" }: { text: string; children?: ReactNode; className?: string; id?: string }) {
  return (
    <div className={`qt-rotating ${className}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text><textPath href={`#${id}`}>{text}</textPath></text>
      </svg>
      <div className="qt-rotating-center">{children}</div>
    </div>
  );
}
