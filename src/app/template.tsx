/**
 * Re-mounted on every navigation, so each page plays a soft CSS entrance.
 * Pure CSS: the content is visible from the first paint instead of waiting for JavaScript.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-enter" style={{ ['--enter-distance' as string]: '12px', animationDuration: '0.45s' }}>
      {children}
    </div>
  )
}
