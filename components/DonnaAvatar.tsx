'use client'

export default function DonnaAvatar({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="rounded-full"
    >
      {/* Soft gradient background */}
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8e8e8" />
          <stop offset="100%" stopColor="#d0d0d0" />
        </linearGradient>
        <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5e6d3" />
          <stop offset="50%" stopColor="#f0ddd0" />
          <stop offset="100%" stopColor="#ebd4cd" />
        </linearGradient>
        <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d2817" />
          <stop offset="100%" stopColor="#2d1f12" />
        </linearGradient>
        <linearGradient id="blazerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f5" />
          <stop offset="100%" stopColor="#e8e8e8" />
        </linearGradient>
        <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f0f0f0" />
        </linearGradient>
        <linearGradient id="innerTechGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a4a4a" />
          <stop offset="50%" stopColor="#3a3a3a" />
          <stop offset="100%" stopColor="#2d2d2d" />
        </linearGradient>
        <linearGradient id="metallicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c0c0c0" />
          <stop offset="100%" stopColor="#a0a0a0" />
        </linearGradient>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
          <feOffset dx="0" dy="1" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.2" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background circle - light gray */}
      <circle cx="100" cy="100" r="100" fill="url(#bgGradient)" />

      {/* Head shape - fair, smooth skin */}
      <ellipse cx="100" cy="110" rx="65" ry="75" fill="url(#skinGradient)" filter="url(#shadow)" />

      {/* Hair - dark brown, bob style, left part */}
      <path
        d="M 50 50 Q 50 45, 60 40 Q 70 35, 80 37 Q 90 39, 100 40 Q 110 39, 120 37 Q 130 35, 140 40 Q 150 45, 150 50 L 150 100 Q 145 95, 140 90 Q 135 85, 130 82 Q 125 79, 120 78 Q 115 77, 110 78 Q 105 77, 100 78 Q 95 77, 90 78 Q 85 79, 80 82 Q 75 85, 70 90 Q 65 95, 60 100 L 60 55 Q 55 50, 50 50 Z"
        fill="url(#hairGradient)"
        filter="url(#shadow)"
      />
      {/* Left side part */}
      <path
        d="M 95 40 Q 100 38, 105 40"
        stroke="#2d1f12"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />

      {/* Light gray/off-white blazer */}
      <path
        d="M 70 120 L 75 115 L 85 115 L 90 120 L 110 120 L 115 115 L 125 115 L 130 120 L 130 140 L 70 140 Z"
        fill="url(#blazerGradient)"
        filter="url(#shadow)"
      />
      {/* Blazer collar and lapels */}
      <path
        d="M 85 115 L 100 110 L 115 115"
        stroke="#d0d0d0"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M 90 120 L 100 115 L 110 120"
        stroke="#d0d0d0"
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />

      {/* High-collared futuristic inner garment - white/light gray with dark gray/silver accents */}
      <path
        d="M 80 115 L 85 110 L 90 112 L 95 115 L 105 115 L 110 112 L 115 110 L 120 115 L 120 135 L 80 135 Z"
        fill="#f8f8f8"
        opacity="0.9"
      />
      {/* Dark gray/silver metallic accents around neckline */}
      <path
        d="M 85 110 L 90 108 L 95 110 L 105 110 L 110 108 L 115 110"
        stroke="url(#innerTechGradient)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Metallic accents on chest */}
      <ellipse cx="100" cy="125" rx="18" ry="8" fill="url(#innerTechGradient)" opacity="0.7" />
      <ellipse cx="100" cy="125" rx="16" ry="6" fill="url(#metallicGradient)" opacity="0.5" />
      <line x1="92" y1="123" x2="108" y2="123" stroke="#5a5a5a" strokeWidth="0.5" opacity="0.6" />
      <line x1="95" y1="125" x2="105" y2="125" stroke="#5a5a5a" strokeWidth="0.5" opacity="0.6" />
      <line x1="92" y1="127" x2="108" y2="127" stroke="#5a5a5a" strokeWidth="0.5" opacity="0.6" />

      {/* Minimalist white headphones/earpieces with dark gray accents */}
      <ellipse cx="58" cy="95" rx="14" ry="10" fill="url(#techGradient)" opacity="0.95" filter="url(#shadow)" />
      <ellipse cx="58" cy="95" rx="12" ry="8" fill="#ffffff" opacity="0.9" />
      <ellipse cx="58" cy="95" rx="10" ry="6" fill="#f0f0f0" opacity="0.7" />
      {/* Dark gray accent */}
      <ellipse cx="56" cy="93" rx="3" ry="2" fill="#4a4a4a" opacity="0.6" />
      <ellipse cx="60" cy="97" rx="2" ry="1.5" fill="#3a3a3a" opacity="0.5" />

      <ellipse cx="142" cy="95" rx="14" ry="10" fill="url(#techGradient)" opacity="0.95" filter="url(#shadow)" />
      <ellipse cx="142" cy="95" rx="12" ry="8" fill="#ffffff" opacity="0.9" />
      <ellipse cx="142" cy="95" rx="10" ry="6" fill="#f0f0f0" opacity="0.7" />
      {/* Dark gray accent */}
      <ellipse cx="144" cy="93" rx="3" ry="2" fill="#4a4a4a" opacity="0.6" />
      <ellipse cx="140" cy="97" rx="2" ry="1.5" fill="#3a3a3a" opacity="0.5" />

      {/* Eyes - bright blue, large, looking forward */}
      <ellipse cx="85" cy="105" rx="7" ry="9" fill="#4a90e2" />
      <ellipse cx="115" cy="105" rx="7" ry="9" fill="#4a90e2" />
      <ellipse cx="87" cy="103" rx="4" ry="5" fill="#6bb3ff" opacity="0.8" />
      <ellipse cx="117" cy="103" rx="4" ry="5" fill="#6bb3ff" opacity="0.8" />
      <ellipse cx="88" cy="104" rx="2.5" ry="3" fill="#ffffff" opacity="0.9" />
      <ellipse cx="118" cy="104" rx="2.5" ry="3" fill="#ffffff" opacity="0.9" />
      <circle cx="89" cy="105" r="1.5" fill="#1a4a7a" />
      <circle cx="119" cy="105" r="1.5" fill="#1a4a7a" />

      {/* Eyebrows - dark brown, neatly arched */}
      <path
        d="M 78 95 Q 85 92, 92 95"
        stroke="#3d2817"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 108 95 Q 115 92, 122 95"
        stroke="#3d2817"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Nose - small, straight */}
      <ellipse cx="100" cy="115" rx="2.5" ry="3.5" fill="#ebd4cd" opacity="0.4" />

      {/* Mouth - subtle, gentle smile, natural pinkish-peach lips */}
      <path
        d="M 90 125 Q 100 128, 110 125"
        stroke="#d4a5a5"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <ellipse cx="100" cy="126" rx="8" ry="3" fill="#f5c2c2" opacity="0.3" />

      {/* Subtle highlights for smooth texture */}
      <ellipse cx="100" cy="100" rx="50" ry="60" fill="#ffffff" opacity="0.1" />
      <ellipse cx="95" cy="95" rx="20" ry="25" fill="#ffffff" opacity="0.15" />
      
      {/* Blazer highlights */}
      <ellipse cx="100" cy="125" rx="25" ry="8" fill="#ffffff" opacity="0.2" />
    </svg>
  )
}
