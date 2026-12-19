type Props = {
  variant: number
}

export function StoryChapterArt({ variant }: Props) {
  const index = variant % 4
  return (
    <div className="story-art story-art--chapter" aria-hidden="true">
      {index === 0 && (
        <svg viewBox="0 0 400 280" role="presentation">
          <rect x="56" y="48" width="120" height="88" rx="8" fill="var(--art-plane-top)" stroke="var(--art-stroke)" />
          <path d="M72 108 L104 80 L136 108" fill="none" stroke="var(--art-accent)" strokeWidth="2" />
          <rect x="200" y="72" width="144" height="8" rx="4" fill="var(--art-muted)" />
          <rect x="200" y="92" width="120" height="8" rx="4" fill="var(--art-muted)" opacity="0.85" />
          <rect x="200" y="112" width="128" height="8" rx="4" fill="var(--art-muted)" opacity="0.7" />
          <circle cx="320" cy="200" r="36" fill="var(--art-plane-mid)" stroke="var(--art-accent)" />
          <path d="M308 200 L316 208 L334 188" stroke="var(--art-warm)" strokeWidth="3" fill="none" />
        </svg>
      )}
      {index === 1 && (
        <svg viewBox="0 0 400 280" role="presentation">
          <circle cx="140" cy="140" r="52" fill="none" stroke="var(--art-accent)" strokeWidth="7" opacity="0.9" />
          <circle cx="140" cy="140" r="20" fill="var(--art-plane-top)" stroke="var(--art-stroke)" />
          <rect x="232" y="88" width="128" height="96" rx="12" fill="var(--art-plane-top)" stroke="var(--art-stroke)" />
          <rect x="248" y="104" width="96" height="56" rx="6" fill="var(--art-plane-mid)" />
          <path d="M248 200 L296 168 L344 200" fill="var(--art-accent)" opacity="0.88" />
        </svg>
      )}
      {index === 2 && (
        <svg viewBox="0 0 400 280" role="presentation">
          <rect x="64" y="64" width="140" height="100" rx="10" fill="var(--art-plane-top)" stroke="var(--art-accent)" />
          <path d="M80 148 L120 108 L160 148" fill="none" stroke="var(--art-link)" strokeWidth="2" />
          <rect x="228" y="56" width="108" height="72" rx="8" fill="var(--art-plane-mid)" stroke="var(--art-stroke)" />
          <g fill="var(--art-accent)">
            <circle cx="248" cy="88" r="4" />
            <circle cx="268" cy="76" r="4" />
            <circle cx="288" cy="92" r="4" />
            <circle cx="308" cy="80" r="4" />
          </g>
          <path
            d="M248 108 C268 120, 288 132, 308 144"
            fill="none"
            stroke="var(--art-warm)"
            strokeWidth="2"
          />
          <rect x="228" y="168" width="108" height="56" rx="8" fill="var(--art-plane-side)" stroke="var(--art-stroke)" />
        </svg>
      )}
      {index === 3 && (
        <svg viewBox="0 0 400 280" role="presentation">
          <circle cx="120" cy="96" r="28" fill="var(--art-plane-top)" stroke="var(--art-accent)" />
          <circle cx="200" cy="80" r="28" fill="var(--art-plane-top)" stroke="var(--art-accent)" />
          <circle cx="280" cy="96" r="28" fill="var(--art-plane-top)" stroke="var(--art-accent)" />
          <path d="M80 200 L160 160 L240 200 L320 160" fill="none" stroke="var(--art-link)" strokeWidth="2.5" />
          <rect x="96" y="208" width="208" height="40" rx="8" fill="var(--art-plane-mid)" stroke="var(--art-stroke)" />
        </svg>
      )}
    </div>
  )
}