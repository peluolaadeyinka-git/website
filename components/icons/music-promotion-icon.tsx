import { forwardRef, type SVGProps } from 'react'
import type { LucideIcon } from 'lucide-react'

type MusicPromotionIconProps = SVGProps<SVGSVGElement> & {
  size?: string | number
}

/**
 * Transparent monoline digital-marketing / music-promotion icon:
 * phone, tilted megaphone, sound lines, and app symbols.
 */
export const MusicPromotionIcon = forwardRef<SVGSVGElement, MusicPromotionIconProps>(
  ({ size = 24, strokeWidth = 1.7, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Smartphone */}
      <rect x="2.6" y="3.4" width="8" height="17.2" rx="1.8" />
      <rect x="5.1" y="4.2" width="3" height="0.9" rx="0.45" />
      <path d="M5.4 19.1h2.4" />

      {/* Tilted megaphone overlapping the phone */}
      <g transform="rotate(-22 10.5 11.5)">
        <path d="M7.6 10.4 13 8.2v6.6l-5.4-2.2z" />
        <path d="M9.1 15a2.4 2.4 0 0 1-4.3 1.2" />
        <path d="M13 9.6h1.1a1.8 1.8 0 0 1 0 3.6H13" />
      </g>

      {/* Three radiating sound lines */}
      <path d="m14.7 7.2 1.5-1.5" />
      <path d="M16.4 10.1h1.8" />
      <path d="m14.9 13 1.6 1.1" />

      {/* App icon: camera */}
      <rect x="18" y="2.2" width="4" height="4" rx="1" />
      <rect x="18.9" y="3.3" width="2.2" height="1.6" rx="0.4" />
      <circle cx="20" cy="4.1" r="0.45" />
      <path d="M19.4 3.3v-.3h1.2v.3" />

      {/* App icon: landscape */}
      <rect x="18.5" y="7" width="4" height="4" rx="1" />
      <circle cx="21.1" cy="8.2" r="0.35" />
      <path d="m19.1 10 1.2-1.4 1 1 .8-.7 1.1 1.2" />

      {/* App icon: play button */}
      <rect x="18.5" y="12" width="4" height="4" rx="1" />
      <path d="m19.8 13.2 2 1.8-2 1.8z" />

      {/* App icon: bold F */}
      <rect x="18" y="17" width="4" height="4" rx="1" />
      <path
        d="M19.2 18h2.5v.9h-1.6v.8h1.3v.9h-1.3v1.1h-1z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  ),
) as LucideIcon

MusicPromotionIcon.displayName = 'MusicPromotionIcon'
