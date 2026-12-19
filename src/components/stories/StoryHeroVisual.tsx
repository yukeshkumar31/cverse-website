export function StoryHeroVisual() {
  return (
    <div className="story-art story-art--hero" aria-hidden="true">
      <svg viewBox="0 0 480 320" role="presentation">
        <g>
          <path
            d="M48 196 L240 96 L432 196 L240 296 Z"
            fill="var(--art-plane-side)"
            stroke="var(--art-stroke)"
          />
          <path d="M48 196 L48 216 L240 316 L240 296 Z" fill="var(--art-plane-mid)" />
          <path d="M432 196 L432 216 L240 316 L240 296 Z" fill="var(--art-plane-deep)" />
        </g>
        <g>
          <path
            d="M144 72 L288 24 L360 56 L216 104 Z"
            fill="var(--art-plane-top)"
            stroke="var(--art-accent)"
            strokeWidth="1.5"
          />
          <path d="M144 72 L144 152 L216 184 L216 104 Z" fill="var(--art-plane-mid)" />
          <path d="M216 104 L360 56 L360 136 L216 184 Z" fill="var(--art-plane-side)" />
          <g stroke="var(--art-accent)" strokeWidth="2.5" strokeLinecap="round">
            <path d="M168 128 L264 88" />
            <path d="M160 144 L296 84" opacity="0.75" />
            <path d="M152 160 L228 124" stroke="var(--art-warm)" />
          </g>
        </g>
        <g fill="var(--art-accent)">
          <circle cx="312" cy="220" r="5" />
          <circle cx="336" cy="208" r="5" />
          <circle cx="360" cy="196" r="5" />
        </g>
        <g fill="none" stroke="var(--art-warm)" strokeWidth="2" strokeLinecap="round">
          <path d="M312 220 C336 200, 364 176, 388 152" />
          <path d="M216 184 C252 196, 286 206, 312 220" />
        </g>
      </svg>
    </div>
  )
}