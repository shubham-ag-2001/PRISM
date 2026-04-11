/**
 * Spinner — Loading indicator component.
 *
 * @param {{ size?: 'sm'|'md'|'lg', color?: string, label?: string }} props
 */
export default function Spinner({ size = 'md', color = 'var(--clr-emerald)', label = 'Loading…' }) {
  const sizes = { sm: 16, md: 24, lg: 36 };
  const px = sizes[size] ?? sizes.md;

  return (
    <span
      role="status"
      aria-label={label}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        style={{ animation: 'spin 0.75s linear infinite', flexShrink: 0 }}
      >
        <circle
          cx="12" cy="12" r="10"
          stroke={color}
          strokeWidth="2.5"
          strokeOpacity="0.2"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
