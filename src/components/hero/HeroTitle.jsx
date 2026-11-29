// The name, set huge: each line behind its own mask, each letter its own span so the timeline can raise them one by
// one; screen readers get the plain words.
export default function HeroTitle({ lines, subtitle }) {
  return (
    <h1 id="hero-title" className="hx-title" aria-label={`${lines.join(' ')} ${subtitle}`}>
      {lines.map((line, i) => (
        <span className={`hx-line hx-line-${i + 1}`} key={line} aria-hidden="true">
          <span className="hx-word">{[...line].map((ch, j) => <span className="hx-ch" key={j}>{ch}</span>)}</span>
          {i === lines.length - 1 && <span className="hx-sub"><span>{subtitle}</span></span>}
        </span>
      ))}
    </h1>
  );
}
