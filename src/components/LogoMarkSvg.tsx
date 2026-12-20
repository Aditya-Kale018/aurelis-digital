/**
 * Crisp, zero-gradient 2D SVG trace of the Aurelis Digital "A" mark.
 * Used as the instant first-paint placeholder, WebGL fallback, and reduced-motion mark.
 */
export function LogoMarkSvg({
  className = 'h-16 w-16',
  dark = false,
  onPurple = false,
}: {
  className?: string;
  dark?: boolean;
  onPurple?: boolean;
}) {
  const barColor = onPurple ? '#FAF9F6' : '#623DF2';
  const mainInk = onPurple ? '#0B0B1A' : dark ? '#FAF9F6' : '#0B0B1A';
  const strokeInk = dark ? '#FAF9F6' : '#0B0B1A';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left slanted purple bar */}
      <polygon
        points="24.9,63.5 46.1,63.5 23.2,100 0.5,100"
        fill={barColor}
        stroke={strokeInk}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Center peak & right diagonal leg */}
      <polygon
        points="50.2,24.6 100,100 72.9,100 49.5,60.0 30.2,54.6"
        fill={mainInk}
        stroke={strokeInk}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Right slanted purple pillar */}
      <polygon
        points="81.7,14.0 96.0,0 96.0,84.0 81.7,60.0"
        fill={barColor}
        stroke={strokeInk}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
