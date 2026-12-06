/**
 * Splits text into letters that roll upward to a duplicate on hover of the
 * nearest `.group` ancestor. Screen readers get the plain string once.
 */
export default function RollText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`roll ${className}`} aria-label={text} role="text">
      {Array.from(text).map((ch, i) => {
        const c = ch === " " ? " " : ch;
        return (
          <span key={i} className="roll-char" style={{ ["--i" as string]: i }} aria-hidden="true">
            <span>{c}</span>
            <span>{c}</span>
          </span>
        );
      })}
    </span>
  );
}
