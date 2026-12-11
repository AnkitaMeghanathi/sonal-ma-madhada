export function MacroTempleBell() {
  return (
    <svg
      viewBox="0 0 260 320"
      className="macro-bell-svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassBody" x1="18%" y1="10%" x2="86%" y2="92%">
          <stop offset="0%" stopColor="#6c4519" />
          <stop offset="28%" stopColor="#d9aa57" />
          <stop offset="52%" stopColor="#f8e3a8" />
          <stop offset="74%" stopColor="#a7722d" />
          <stop offset="100%" stopColor="#42250b" />
        </linearGradient>

        <linearGradient id="brassRim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#583412" />
          <stop offset="35%" stopColor="#f5db9b" />
          <stop offset="65%" stopColor="#c79142" />
          <stop offset="100%" stopColor="#4c2a0c" />
        </linearGradient>

        <linearGradient id="goldenSweep" x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor="#fff7dc" stopOpacity="0" />
          <stop offset="45%" stopColor="#fff6d4" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#f3c569" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#f3c569" stopOpacity="0" />
        </linearGradient>

        <clipPath id="bellSilhouetteClip">
          <path d="M130 82C86 82 68 124 62 174C57 212 41 232 28 244H232C219 232 203 212 198 174C192 124 174 82 130 82Z" />
        </clipPath>
      </defs>

      {/* Chain & Hanging Bracket */}
      <line x1="130" y1="0" x2="130" y2="54" stroke="#b38239" strokeWidth="5" />
      <rect x="122" y="14" width="16" height="26" rx="8" stroke="#e4bd72" strokeWidth="3.5" />
      <circle cx="130" cy="64" r="14" stroke="url(#brassRim)" strokeWidth="5" fill="#221107" />
      <path d="M110 82C118 68 142 68 150 82H110Z" fill="url(#brassRim)" />

      {/* Bell Main Body */}
      <path
        d="M130 82C86 82 68 124 62 174C57 212 41 232 28 244H232C219 232 203 212 198 174C192 124 174 82 130 82Z"
        fill="url(#brassBody)"
      />

      {/* Embossed Traditional Bands */}
      <path d="M72 138C98 145 162 145 188 138" stroke="#5b3410" strokeWidth="3" strokeOpacity="0.65" />
      <path d="M71 141C98 148 162 148 189 141" stroke="#fae6b1" strokeWidth="1.4" strokeOpacity="0.55" />

      <path d="M56 196C94 205 166 205 204 196" stroke="#5b3410" strokeWidth="3.5" strokeOpacity="0.68" />
      <path d="M55 200C94 209 166 209 205 200" stroke="#fae6b1" strokeWidth="1.5" strokeOpacity="0.6" />

      {/* Decorative Carved Lotus Dots */}
      <g fill="#5b3410" fillOpacity="0.55">
        <circle cx="96" cy="170" r="3" />
        <circle cx="113" cy="173" r="3" />
        <circle cx="130" cy="174" r="3.4" />
        <circle cx="147" cy="173" r="3" />
        <circle cx="164" cy="170" r="3" />
      </g>

      {/* Moving Golden Light Reflection Clipped to Bell */}
      <g clipPath="url(#bellSilhouetteClip)">
        <rect
          className="bell-light-sweep"
          x="-110"
          y="72"
          width="96"
          height="190"
          transform="skewX(-18)"
          fill="url(#goldenSweep)"
        />
      </g>

      {/* Bottom Rim & Clapper */}
      <path d="M26 244H234L228 254H32L26 244Z" fill="url(#brassRim)" />
      <ellipse cx="130" cy="254" rx="92" ry="7" fill="#2c1508" />
      <line x1="130" y1="244" x2="130" y2="266" stroke="#855720" strokeWidth="5" />
      <circle cx="130" cy="272" r="13" fill="url(#brassRim)" />
    </svg>
  )
}

export function SacredWindowShutters() {
  return (
    <div className="sacred-window-rig" aria-hidden="true">
      <div className="window-door window-door-left">
        <div className="door-panel">
          <span className="door-medallion">✦</span>
        </div>
      </div>
      <div className="window-door window-door-right">
        <div className="door-panel">
          <span className="door-medallion">✦</span>
        </div>
      </div>
      <div className="window-arch-crown">
        <svg viewBox="0 0 360 88" fill="none" className="arch-crown-svg">
          <path
            d="M12 86C12 44 68 18 180 18C292 18 348 44 348 86"
            stroke="#e8c374"
            strokeWidth="2.5"
          />
          <path
            d="M28 86C28 52 78 30 180 30C282 30 332 52 332 86"
            stroke="#b73923"
            strokeWidth="5"
          />
          <circle cx="180" cy="18" r="7" fill="#f2d68d" stroke="#8f2414" strokeWidth="2" />
        </svg>
      </div>
    </div>
  )
}

export function DiyaMatchFlame() {
  return (
    <div className="matchcut-diya-wrap" aria-hidden="true">
      <div className="matchcut-glow" />
      <svg viewBox="0 0 120 140" className="matchcut-flame-svg" fill="none">
        <defs>
          <radialGradient id="matchFlameOuter" cx="50%" cy="62%" r="54%">
            <stop offset="0%" stopColor="#fffbe6" />
            <stop offset="40%" stopColor="#f6c155" />
            <stop offset="80%" stopColor="#cf4b1f" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7b140d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M60 12C60 12 84 48 84 72C84 86.5 73.2 98 60 98C46.8 98 36 86.5 36 72C36 48 60 12 60 12Z"
          fill="url(#matchFlameOuter)"
        />
        <path
          d="M60 36C60 36 72 58 72 73C72 81.5 66.6 88 60 88C53.4 88 48 81.5 48 73C48 58 60 36 60 36Z"
          fill="#fff9dd"
        />
        <path d="M40 108C45 120 75 120 80 108H40Z" fill="#b78237" />
      </svg>
    </div>
  )
}

export function FloralCornerEdges() {
  return (
    <div className="floral-edges" aria-hidden="true">
      <svg viewBox="0 0 140 140" className="floral-corner floral-tl" fill="none">
        <path d="M8 128C12 64 56 16 128 10" stroke="#e4bc6e" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="24" cy="30" r="11" fill="#d97f26" />
        <circle cx="24" cy="30" r="5" fill="#f7d070" />
        <circle cx="48" cy="20" r="8" fill="#b82f24" />
        <circle cx="16" cy="54" r="8" fill="#f4e6c8" />
        <circle cx="68" cy="14" r="6" fill="#d97f26" />
      </svg>

      <svg viewBox="0 0 140 140" className="floral-corner floral-tr" fill="none">
        <path d="M8 128C12 64 56 16 128 10" stroke="#e4bc6e" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="24" cy="30" r="11" fill="#d97f26" />
        <circle cx="24" cy="30" r="5" fill="#f7d070" />
        <circle cx="48" cy="20" r="8" fill="#b82f24" />
        <circle cx="16" cy="54" r="8" fill="#f4e6c8" />
        <circle cx="68" cy="14" r="6" fill="#d97f26" />
      </svg>

      {/* Sparingly placed petals */}
      <span className="spare-petal sp-1" />
      <span className="spare-petal sp-2" />
      <span className="spare-petal sp-3" />
    </div>
  )
}

export function SacredHeroEmblem() {
  return (
    <svg viewBox="0 0 160 160" className="hero-emblem-svg" fill="none" aria-hidden="true">
      <circle
        className="emblem-stroke"
        cx="80"
        cy="80"
        r="64"
        stroke="#dfba6e"
        strokeWidth="1.2"
        strokeDasharray="404"
      />
      <circle
        className="emblem-stroke"
        cx="80"
        cy="80"
        r="50"
        stroke="#c54528"
        strokeWidth="1"
        strokeDasharray="315"
      />
      <path
        className="emblem-stroke"
        d="M80 24C94 48 94 68 80 80C66 68 66 48 80 24Z"
        stroke="#f4d996"
        strokeWidth="1.4"
        strokeDasharray="140"
      />
      <path
        className="emblem-stroke"
        d="M80 136C94 112 94 92 80 80C66 92 66 112 80 136Z"
        stroke="#f4d996"
        strokeWidth="1.4"
        strokeDasharray="140"
      />
      <path
        className="emblem-stroke"
        d="M24 80C48 66 68 66 80 80C68 94 48 94 24 80Z"
        stroke="#dfba6e"
        strokeWidth="1.3"
        strokeDasharray="140"
      />
      <path
        className="emblem-stroke"
        d="M136 80C112 66 92 66 80 80C92 94 112 94 136 80Z"
        stroke="#dfba6e"
        strokeWidth="1.3"
        strokeDasharray="140"
      />
      <circle cx="80" cy="80" r="5" fill="#f4d996" />
    </svg>
  )
}
