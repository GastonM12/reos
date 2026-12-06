import {
  COLOR_MARCA,
  LOGO_DIAGONAL,
  LOGO_GROSOR,
  LOGO_TRAZOS,
  LOGO_VIEWBOX,
} from "@/lib/brand-logo";

interface LogoReosProps {
  size?: number;
  color?: string;
  className?: string;
  title?: string;
}

/** Official REOS isotipo SVG component. */
export function LogoReos({
  size = 32,
  color = COLOR_MARCA,
  className,
  title = "REOS",
}: LogoReosProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={LOGO_VIEWBOX}
      className={className}
      role="img"
      aria-label={title}
    >
      <g fill="none" stroke={color} strokeWidth={LOGO_GROSOR}>
        {LOGO_TRAZOS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <polygon points={LOGO_DIAGONAL} fill={color} />
    </svg>
  );
}
