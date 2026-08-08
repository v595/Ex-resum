const ctaWaves = [
  { d: "M0,160 Q180,260 360,160 T720,160 T1080,160 T1440,160 T1800,160 T2160,160 T2520,160 T2880,160", opacity: 0.8, strokeWidth: 3, duration: "30s", direction: "normal" as const },
  { d: "M0,160 Q180,80 360,160 T720,160 T1080,160 T1440,160 T1800,160 T2160,160 T2520,160 T2880,160", opacity: 0.6, strokeWidth: 2.5, duration: "40s", direction: "reverse" as const },
  { d: "M0,200 Q180,320 360,200 T720,200 T1080,200 T1440,200 T1800,200 T2160,200 T2520,200 T2880,200", opacity: 0.5, strokeWidth: 2, duration: "24s", direction: "normal" as const },
  { d: "M0,120 Q180,40 360,120 T720,120 T1080,120 T1440,120 T1800,120 T2160,120 T2520,120 T2880,120", opacity: 0.4, strokeWidth: 1.5, duration: "35s", direction: "reverse" as const },
  { d: "M0,240 Q180,360 360,240 T720,240 T1080,240 T1440,240 T1800,240 T2160,240 T2520,240 T2880,240", opacity: 0.3, strokeWidth: 1.2, duration: "20s", direction: "normal" as const },
  { d: "M0,80 Q180,0 360,80 T720,80 T1080,80 T1440,80 T1800,80 T2160,80 T2520,80 T2880,80", opacity: 0.2, strokeWidth: 1, duration: "28s", direction: "reverse" as const },
];

export function CtaWaveBackground() {
  return (
    <div className="absolute inset-x-0 bottom-0 top-auto w-full h-[60%] sm:h-[80%] pointer-events-none overflow-hidden z-0">
      {ctaWaves.map((w, i) => (
        <svg
          key={i}
          viewBox="0 0 2880 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-[200%] h-full anim-wave"
          style={{ opacity: w.opacity, animationDuration: w.duration, animationDirection: w.direction }}
        >
          <path fill="none" stroke="#ffffff" strokeWidth={w.strokeWidth} d={w.d} />
        </svg>
      ))}
    </div>
  );
}
