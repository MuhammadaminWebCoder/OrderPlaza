import { fmt } from '../../lib/motion.js';

// The building in four numbers along the bottom of the opening; the final figures are in the markup (so the page is
// right without motion), the timeline counts them up from zero
export default function HeroStats({ stats }) {
  return (
    <dl className="hx-stats">
      {stats.map(s => (
        <div key={s.label} className="hx-stat">
          <dt>{s.label}</dt>
          <dd>{s.approx && <span className="hx-approx">≈</span>}<span className="hx-num" data-v={s.value} data-dec={s.dec || 0}>{fmt(s.value, s.dec || 0)}</span><small>{s.unit}</small></dd>
        </div>
      ))}
    </dl>
  );
}
