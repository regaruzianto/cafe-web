import type { ReactNode } from 'react'

const Svg = ({ children, size = 24 }: { children: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

type P = { size?: number }
export const ArrowRight = (p: P) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
export const ArrowLeft = (p: P) => <Svg {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>
export const Cup = (p: P) => <Svg {...p}><path d="M5 11h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 12h1.5a2.5 2.5 0 0 1 0 5H17M9 3v3M13 3v3" /></Svg>
export const Heart = (p: P) => <Svg {...p}><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="currentColor" /></Svg>
export const Users = (p: P) => <Svg {...p}><circle cx="9" cy="8" r="3.2" fill="currentColor" /><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 5a3 3 0 0 1 0 6M18 14.8c1.8.7 3 2.4 3 5.2" /></Svg>
export const Pin = (p: P) => <Svg {...p}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></Svg>
export const Clock = (p: P) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
export const Phone = (p: P) => <Svg {...p}><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Svg>
export const Coin = (p: P) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M14.500 9.500c-.5-1-1.500-1.500-2.500-1.500-1.500 0-2.500.8-2.500 2s1 1.700 2.500 2 2.500.8 2.500 2-1 2-2.500 2c-1.100 0-2.100-.5-2.600-1.500M12 6.500V8M12 16v1.500" /></Svg>
export const Lock = (p: P) => <Svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Svg>
export const Gift = (p: P) => <Svg {...p}><rect x="4" y="9" width="16" height="11" rx="1" /><path d="M3 9h18M12 9v11M12 9c-2 0-4-1-4-2.500S10 4 12 9zM12 9c2 0 4-1 4-2.500S14 4 12 9z" /></Svg>
export const Bolt = (p: P) => <Svg {...p}><path d="M13 3L5 14h6l-1 7 8-11h-6z" /></Svg>
export const Instagram = (p: P) => <Svg {...p}><rect x="4" y="4" width="16" height="16" rx="4.500" /><circle cx="12" cy="12" r="3.500" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></Svg>
export const Facebook = (p: P) => <Svg {...p}><path d="M14 8h2V4.500h-2.500A3.500 3.500 0 0 0 10 8v2H8v3.500h2V20h3.500v-6.500H16l.5-3.500h-3V8.500c0-.3.200-.5.500-.5z" fill="currentColor" stroke="none" /></Svg>
export const TikTok = (p: P) => <Svg {...p}><path d="M14 4v10.500a3.500 3.500 0 1 1-3.500-3.500M14 4c.3 2.500 2 4 4.500 4.200" /></Svg>
export const XIcon = (p: P) => <Svg {...p}><path d="M5 5l14 14M19 5L5 19" /></Svg>
export const Star = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.8z" /></svg>
)
export const Pine = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M24 3l5 6h-3l5 6h-4l6 7h-5l5 7H10l5-7h-5l6-7h-4l5-6h-3z" />
    <rect x="22" y="36" width="4" height="8" />
  </svg>
)
