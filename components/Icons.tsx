import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export const BackIcon    = (p: P) => <svg {...base} {...p}><polyline points="14 6 8 12 14 18" /></svg>
export const ArrowIcon   = (p: P) => <svg {...base} {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
export const CheckIcon   = (p: P) => <svg {...base} {...p}><polyline points="5 12 10 17 19 7"/></svg>
export const CopyIcon    = (p: P) => <svg {...base} {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>
export const LinkIcon    = (p: P) => <svg {...base} {...p}><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 1 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 1 0 5.66 5.66l1-1"/></svg>
export const EditIcon    = (p: P) => <svg {...base} {...p}><path d="M14 5l5 5-9 9H5v-5z"/></svg>
export const MsgIcon     = (p: P) => <svg {...base} {...p}><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4z"/></svg>
export const MailIcon    = (p: P) => <svg {...base} {...p}><rect x="3" y="5.5" width="18" height="13" rx="2"/><polyline points="3.5 7 12 13 20.5 7"/></svg>
export const ShareIcon   = (p: P) => <svg {...base} {...p}><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8 11l8-4M8 13l8 4"/></svg>
export const WhatsAppIcon = (p: P) => <svg {...base} {...p}><path d="M5 19l1.2-3.6A7 7 0 1 1 9 18.4z"/><path d="M9 9c.5 2 2 3.5 4 4l1.4-1.3 2 .8.2 1.6c-3 .8-6.2-.4-7.8-3-1-1.7-.6-3.4.2-4l1.6.3.4 1.6z" fill="currentColor" stroke="none"/></svg>
