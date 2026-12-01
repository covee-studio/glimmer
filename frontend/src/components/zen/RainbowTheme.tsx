import { SCENE_SURFACES } from './sceneSurfaces'
import { useId } from 'react'

// Keep the persisted `rainbow` identity. After rain now depicts clearing clouds,
// with a single daylight opening rather than a decorative spectrum.
function ClearingClouds() {
  const id = useId().replace(/:/g, '')
  return <svg className="after-rain-clouds" viewBox="0 0 1200 800" preserveAspectRatio="none">
    <defs>
      <linearGradient id={`${id}-cloud-far`} x1="0" y1="0" x2=".2" y2="1">
        <stop stopColor="#9fb8cc" stopOpacity=".58" />
        <stop offset=".7" stopColor="#e3edf3" stopOpacity=".74" />
        <stop offset="1" stopColor="#ffffff" stopOpacity=".86" />
      </linearGradient>
      <linearGradient id={`${id}-cloud-near`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#ffffff" stopOpacity=".9" />
        <stop offset=".35" stopColor="#e2edf3" stopOpacity=".8" />
        <stop offset="1" stopColor="#a5bfd0" stopOpacity=".46" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="10" /></filter>
    </defs>
    <g filter={`url(#${id}-soft)`}>
      <path className="after-rain-cloud-far" fill={`url(#${id}-cloud-far)`} d="M-100-80H900C850-5 754 20 698 62S624 109 550 93S448 76 397 120S297 163 224 141S93 144-100 214Z" />
      <path className="after-rain-cloud-near" fill={`url(#${id}-cloud-near)`} d="M-100 740C65 698 157 740 264 715S431 672 533 694S678 684 754 634S898 594 970 616S1130 602 1300 557V900H-100Z" />
    </g>
  </svg>
}

// A faint arc in the clearing sky, so the theme keeps a recognizable anchor
// without turning into a decorative spectrum.
function RainbowArc() {
  const id = useId().replace(/:/g, '')
  const bands = ['#e07878', '#eeb96e', '#e3d67f', '#8fca96', '#7fadd8', '#a897d4']
  return <svg className="after-rain-arc" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
    <defs>
      <filter id={`${id}-arc-soft`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.6" /></filter>
      <linearGradient id={`${id}-arc-fade`} gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="270">
        <stop offset="0" stopColor="white" /><stop offset=".55" stopColor="white" stopOpacity=".6" /><stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <mask id={`${id}-arc-mask`}><rect width="1200" height="800" fill={`url(#${id}-arc-fade)`} /></mask>
    </defs>
    {/* Kept in the top-right clearing, clear of the reading column and the header,
        fading out toward the horizon so it reads as sky, not a sticker. */}
    <g filter={`url(#${id}-arc-soft)`} fill="none" opacity=".55" mask={`url(#${id}-arc-mask)`}>
      {bands.map((color, i) => (
        <path key={color} d="M745 230 A 85 85 0 0 1 915 230" stroke={color} strokeWidth="5" transform={`translate(0 ${i * 4.5})`} />
      ))}
    </g>
  </svg>
}

function AfterRainScene({ preview = false }: { preview?: boolean }) {
  return <div aria-hidden className={`theme-scene ${preview ? 'theme-preview ' : ''}after-rain-scene`} style={{ background: SCENE_SURFACES.rainbow }}>
    <ClearingClouds /><RainbowArc /><div className="after-rain-rays" /><div className="after-rain-daylight" />
  </div>
}

export function RainbowTheme() { return <AfterRainScene /> }
export function RainbowPreview() { return <AfterRainScene preview /> }
