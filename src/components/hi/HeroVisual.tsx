export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg viewBox="0 0 640 360" role="presentation">
        <defs>
          <linearGradient id="hero-base-top" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="var(--surface-high)" />
            <stop offset="100%" stopColor="var(--bg-2)" />
          </linearGradient>
          <linearGradient id="hero-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--surface-high)" />
            <stop offset="100%" stopColor="var(--bg)" />
          </linearGradient>
          <linearGradient id="hero-cobalt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4d86ff" />
            <stop offset="100%" stopColor="var(--cobalt)" />
          </linearGradient>
        </defs>

        <rect width="640" height="360" fill="var(--bg-2)" />

        <g>
          <path d="M78 228 L318 118 L558 228 L318 338 Z" fill="url(#hero-base-top)" stroke="var(--line)" />
          <path d="M78 228 L78 250 L318 360 L318 338 Z" fill="var(--surface-container)" />
          <path d="M558 228 L558 250 L318 360 L318 338 Z" fill="var(--bg)" />
          <path d="M118 228 L318 136 L518 228 L318 320 Z" fill="none" stroke="var(--cobalt)" strokeOpacity="0.35" />
        </g>

        <g>
          <path d="M214 78 L368 18 L456 58 L302 118 Z" fill="url(#hero-glass)" stroke="var(--cobalt)" strokeWidth="1.8" />
          <path d="M214 78 L214 188 L302 228 L302 118 Z" fill="var(--surface-container)" stroke="var(--line)" />
          <path d="M302 118 L456 58 L456 168 L302 228 Z" fill="var(--bg)" stroke="var(--line)" />
          <circle cx="246" cy="84" r="4.5" fill="var(--amber)" />
          <circle cx="262" cy="77" r="4.5" fill="var(--blue)" />
          <circle cx="278" cy="70" r="4.5" fill="#4d86ff" />
          <g strokeLinecap="round" strokeWidth="4">
            <path d="M246 118 L338 82" stroke="var(--blue)" />
            <path d="M240 136 L372 84" stroke="var(--blue)" opacity="0.75" />
            <path d="M236 154 L322 120" stroke="var(--amber)" />
            <path d="M234 172 L360 122" stroke="var(--blue)" opacity="0.7" />
            <path d="M232 190 L300 164" stroke="var(--amber)" opacity="0.85" />
          </g>
        </g>

        <g>
          <path d="M96 176 L156 148 L202 168 L142 196 Z" fill="url(#hero-cobalt)" />
          <path d="M96 176 L96 198 L142 218 L142 196 Z" fill="#1d4ed8" />
          <path d="M202 168 L202 190 L142 218 L142 196 Z" fill="var(--blue)" opacity="0.65" />
        </g>
        <g>
          <path d="M118 206 L178 178 L224 198 L164 226 Z" fill="var(--surface-high)" stroke="var(--cobalt)" />
          <path d="M118 206 L118 224 L164 244 L164 226 Z" fill="var(--surface-container)" />
          <path d="M224 198 L224 216 L164 244 L164 226 Z" fill="var(--bg)" />
        </g>

        <g>
          <path d="M430 168 L506 136 L556 158 L480 190 Z" fill="var(--surface-high)" stroke="var(--cobalt)" strokeWidth="1.5" />
          <path d="M430 168 L430 192 L480 214 L480 190 Z" fill="var(--surface-container)" />
          <path d="M556 158 L556 182 L480 214 L480 190 Z" fill="var(--bg)" />
          <circle cx="492" cy="164" r="6" fill="var(--amber)" />
        </g>
        <g>
          <path d="M392 214 L454 188 L498 208 L436 234 Z" fill="url(#hero-cobalt)" />
          <path d="M392 214 L392 232 L436 252 L436 234 Z" fill="#1d4ed8" />
          <path d="M498 208 L498 226 L436 252 L436 234 Z" fill="var(--blue)" opacity="0.6" />
        </g>
        <g>
          <path d="M456 88 L500 70 L530 84 L486 102 Z" fill="var(--surface-high)" stroke="var(--line)" />
          <path d="M456 88 L456 108 L486 122 L486 102 Z" fill="var(--surface-container)" />
          <path d="M530 84 L530 104 L486 122 L486 102 Z" fill="var(--bg)" />
        </g>

        <g fill="none" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round">
          <path d="M202 168 C248 176, 286 196, 332 214" />
          <path d="M436 214 C454 198, 470 186, 492 176" />
          <path d="M368 118 C410 126, 438 142, 456 158" />
        </g>
        <g fill="var(--blue)">
          <circle cx="168" cy="92" r="3.2" />
          <circle cx="512" cy="64" r="2.6" />
          <circle cx="548" cy="118" r="2.4" />
          <circle cx="108" cy="268" r="2.6" />
          <circle cx="286" cy="52" r="2.2" />
        </g>
      </svg>
    </div>
  )
}
