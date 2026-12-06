/**
 * Static, lightweight backdrop for interior pages: a pale aurora (a faint grey bloom top-left, a trace
 * more top-right), two hairline rings that echo the home hero's discs, and a fine dotted corner.
 * No canvas, no animation.
 */
export default function PageBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden page-aurora">
      <div className="absolute -left-40 -top-56 h-[34rem] w-[34rem] rounded-full border border-black/[0.06]" />
      <div className="absolute left-[18%] top-[-9rem] h-[22rem] w-[22rem] rounded-full border border-black/[0.05]" />
      <div
        className="absolute bottom-6 right-[5%] hidden h-24 w-44 opacity-60 md:block"
        style={{
          backgroundImage: 'radial-gradient(circle, #c4c4c4 1.4px, transparent 2px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(135deg, transparent, #000)',
          WebkitMaskImage: 'linear-gradient(135deg, transparent, #000)',
        }}
      />
    </div>
  )
}
