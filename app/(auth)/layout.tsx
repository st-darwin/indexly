import { ReactNode } from "react"
import Image from "next/image"

const AuthIllustrationSvg = () => (
  <svg
    viewBox="0 0 800 1000"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full object-cover"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="authBg" x1="0" y1="0" x2="800" y2="1000" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#171c2d" />
        <stop offset="55%" stopColor="#0f121b" />
        <stop offset="100%" stopColor="#0b0d14" />
      </linearGradient>
      <radialGradient id="authGlow" cx="50%" cy="38%" r="48%">
        <stop offset="0%" stopColor="#d6e0ff" stopOpacity="0.18" />
        <stop offset="55%" stopColor="#2563eb" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#0d0f17" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="spineGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d6e0ff" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.35" />
      </linearGradient>
    </defs>

    <rect width="800" height="1000" fill="url(#authBg)" />
    <rect width="800" height="1000" fill="url(#authGlow)" />

    <circle cx="400" cy="460" r="270" stroke="rgba(214, 224, 255, 0.06)" />
    <circle cx="400" cy="460" r="205" stroke="rgba(214, 224, 255, 0.09)" strokeDasharray="5 8" />
    <circle cx="400" cy="460" r="145" stroke="rgba(214, 224, 255, 0.05)" />

    <rect
      x="196"
      y="258"
      width="330"
      height="212"
      rx="20"
      transform="rotate(-5 196 258)"
      fill="rgba(26, 29, 41, 0.72)"
      stroke="rgba(214, 224, 255, 0.12)"
    />

    <rect
      x="220"
      y="300"
      width="360"
      height="228"
      rx="22"
      fill="rgba(19, 23, 36, 0.92)"
      stroke="rgba(214, 224, 255, 0.2)"
    />
    <rect x="220" y="300" width="8" height="228" rx="4" fill="url(#spineGrad)" />

    <rect x="256" y="336" width="112" height="10" rx="5" fill="rgba(244, 246, 248, 0.8)" />
    <rect x="256" y="358" width="176" height="8" rx="4" fill="rgba(141, 150, 176, 0.45)" />

    <rect x="256" y="408" width="44" height="82" rx="6" fill="rgba(37, 99, 235, 0.24)" stroke="rgba(214, 224, 255, 0.28)" />
    <rect x="310" y="394" width="44" height="96" rx="6" fill="rgba(214, 224, 255, 0.11)" stroke="rgba(214, 224, 255, 0.22)" />
    <rect x="364" y="420" width="44" height="70" rx="6" fill="rgba(214, 224, 255, 0.08)" stroke="rgba(214, 224, 255, 0.16)" />

    <rect
      x="436"
      y="458"
      width="112"
      height="32"
      rx="16"
      fill="rgba(214, 224, 255, 0.08)"
      stroke="rgba(214, 224, 255, 0.2)"
    />
    <circle cx="456" cy="474" r="4" fill="#d6e0ff" />
    <rect x="469" y="470" width="62" height="8" rx="4" fill="rgba(214, 224, 255, 0.72)" />

    <rect x="220" y="756" width="180" height="8" rx="4" fill="rgba(214, 224, 255, 0.18)" />
    <rect x="220" y="776" width="280" height="6" rx="3" fill="rgba(141, 150, 176, 0.16)" />
  </svg>
)

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="auth-container">
      <section className="auth-form">
        <div className="auth-box">
          <div className="flex flex-row items-center gap-2">
            <Image src="/icons/logo.svg" alt="Indexly Logo" width={30} height={30} />
            <h1 className="text-2xl font-semibold text-white">Indexly</h1>
          </div>
          <div>{children}</div>
        </div>
      </section>

      <section className="auth-illustration">
        <AuthIllustrationSvg />
      </section>
    </main>
  )
}

export default layout
