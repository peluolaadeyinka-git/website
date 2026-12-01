import { forwardRef, type SVGProps } from 'react'
import type { LucideIcon } from 'lucide-react'

type DigitalMarketingIconProps = SVGProps<SVGSVGElement> & {
  size?: string | number
}

/**
 * Transparent monoline digital-marketing icon from public/images/digital-marketing-icon.svg.
 * Converted to currentColor so it inherits the service-card badge colour.
 */
export const DigitalMarketingIcon = forwardRef<SVGSVGElement, DigitalMarketingIconProps>(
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
      <path d="M10.1 10.6V7.4a1.2 1.2 0 0 0-1.2-1.2H4.2A1.2 1.2 0 0 0 3 7.4v11.8a1.2 1.2 0 0 0 1.2 1.2h4.7a1.2 1.2 0 0 0 1.2-1.2v-1.2" />
      <path d="M5.1 6.2c.2.6.6.9 1.45.9s1.25-.3 1.45-.9" />
      <path d="M5.6 18.7h1.9" />

      {/* Megaphone */}
      <path d="M6.3 14l5.6-3.4 1.4 3.6-6.2 1.6a1 1 0 0 1-.8-1.8z" />
      <path d="M8.3 13l1.1 2.7" />
      <path d="M8.7 15.6l.6 1.6" />

      {/* Sound lines */}
      <path d="M13.5 9.7l.8-.7" />
      <path d="M14.2 11.5l1.1-.2" />
      <path d="M14.1 13.3l1 .4" />

      {/* Camera app */}
      <rect x="11.3" y="2.8" width="4.4" height="4.4" rx="1.1" />
      <circle cx="13.35" cy="5.15" r="0.72" />
      <path d="M14.7 3.85h.01" />

      {/* Landscape/photo app */}
      <rect x="16.6" y="5.1" width="4.4" height="4.4" rx="1.1" />
      <path d="M17.8 6.35h.01" />
      <path d="M16.95 9.15l1.3-1.35.8.8.55-.5 1.05 1.05" />

      {/* Play app */}
      <rect x="16.8" y="10.9" width="4.4" height="4.4" rx="1.1" />
      <path d="M18.35 12.1l1.75 1-1.75 1z" />

      {/* F app */}
      <rect x="14.4" y="16.6" width="4.4" height="4.4" rx="1.1" />
      <path d="M16.05 19.85v-2.1h1.2" />
      <path d="M16.05 18.85h.95" />
    </svg>
  ),
) as LucideIcon

DigitalMarketingIcon.displayName = 'DigitalMarketingIcon'
