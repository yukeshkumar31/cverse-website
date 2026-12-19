const MOTES = [
  { kind: 'dot', left: '5%', top: '16%', delay: '0s', duration: '16s' },
  { kind: 'plus', left: '11%', top: '38%', delay: '1.4s', duration: '18s' },
  { kind: 'ring', left: '8%', top: '72%', delay: '0.6s', duration: '20s' },
  { kind: 'dash', left: '18%', top: '86%', delay: '2.2s', duration: '15s' },
  { kind: 'dot amber', left: '92%', top: '14%', delay: '0.8s', duration: '17s' },
  { kind: 'plus', left: '88%', top: '34%', delay: '1.8s', duration: '19s' },
  { kind: 'ring', left: '94%', top: '62%', delay: '0.3s', duration: '21s' },
  { kind: 'dash', left: '84%', top: '82%', delay: '2.6s', duration: '16s' },
  { kind: 'dot', left: '48%', top: '8%', delay: '1.1s', duration: '18s' },
  { kind: 'dot amber', left: '62%', top: '92%', delay: '1.6s', duration: '17s' },
] as const

export function SiteBackdrop() {
  return (
    <div className="site-bg" aria-hidden="true">
      <div className="site-bg__dots" />
      {MOTES.map((mote) => (
        <span
          key={`${mote.kind}-${mote.left}-${mote.top}`}
          className={`site-bg__mote site-bg__mote--${mote.kind.replace(' ', '-')}`}
          style={{
            left: mote.left,
            top: mote.top,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  )
}
