import { forwardRef, type SVGProps } from 'react'
import type { LucideIcon } from 'lucide-react'

type MusicPromotionIconProps = SVGProps<SVGSVGElement> & {
  size?: string | number
}

/**
 * Megaphone with radiating music-note and growth marks.
 * Used for the artist management / music promotion service card.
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
      {/* Megaphone */}
      <path d="M3.5 10.5 14.5 7v10l-11-3.5z" />
      <path d="M7 15.2a2.6 2.6 0 0 1-4.8 1.3" />
      <path d="M14.5 9.4h1.7a2.1 2.1 0 0 1 0 4.2h-1.7" />

      {/* Radiating signal marks */}
      <path d="M18.4 10a3.8 3.8 0 0 1 0 4" />
      <circle cx="20.4" cy="9.6" r="0.65" fill="currentColor" stroke="none" />
      <circle cx="20.7" cy="14.3" r="0.65" fill="currentColor" stroke="none" />

      {/* Mini music note */}
      <path d="M17.2 2.4v5.2a1.7 1.7 0 1 1-1.5-1.7" />
      <path d="m17.2 2.4 3.4-.8v4.7" />

      {/* Mini trending-up arrow */}
      <path d="m17.5 20.4 4-4" />
      <path d="M18.8 16.4h2.7v2.7" />
    </svg>
  ),
) as LucideIcon

MusicPromotionIcon.displayName = 'MusicPromotionIcon'
