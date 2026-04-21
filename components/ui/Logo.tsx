import { cn } from "@/lib/cn";

/**
 * Monogram în stil heraldic, inspirat din crest-ul oficial Stanley PM.
 * Cerc navy cu inele aurii + "S" pe serif. Se scalează curat de la 28px (nav) până la 80px (hero).
 */
export function LogoMark({
  className,
  invert = false,
  size = 36,
}: {
  className?: string;
  invert?: boolean;
  size?: number;
}) {
  const gold = "#cfae6f";
  const navy = invert ? "#0a1a33" : "#0a1a33";
  const ring = invert ? "#cfae6f" : "#cfae6f";

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <circle cx="32" cy="32" r="30" fill={navy} />
      <circle cx="32" cy="32" r="29" fill="none" stroke={ring} strokeWidth="0.6" />
      <circle cx="32" cy="32" r="26" fill="none" stroke={ring} strokeWidth="0.6" opacity="0.55" />
      <circle cx="32" cy="32" r="17" fill="none" stroke={ring} strokeWidth="0.5" />
      {/* decorative ticks N/E/S/W — subtle heraldic nod */}
      <line x1="32" y1="2.5" x2="32" y2="5.5" stroke={ring} strokeWidth="0.8" />
      <line x1="32" y1="58.5" x2="32" y2="61.5" stroke={ring} strokeWidth="0.8" />
      <line x1="2.5" y1="32" x2="5.5" y2="32" stroke={ring} strokeWidth="0.8" />
      <line x1="58.5" y1="32" x2="61.5" y2="32" stroke={ring} strokeWidth="0.8" />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontFamily="'Fraunces', 'Playfair Display', Georgia, serif"
        fontSize="26"
        fontWeight="600"
        fill={gold}
        letterSpacing="-0.02em"
      >
        S
      </text>
    </svg>
  );
}

export function Logo({
  className,
  invert = false,
  compact = false,
}: {
  className?: string;
  invert?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-display tracking-tight",
        invert ? "text-ivory-50" : "text-navy-900",
        className,
      )}
    >
      <LogoMark invert={invert} size={compact ? 32 : 38} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.02rem] font-semibold tracking-[0.005em]">
          Stanley
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium uppercase tracking-[0.24em]",
            invert ? "text-gold-400" : "text-gold-600",
          )}
        >
          Property Management
        </span>
      </span>
    </span>
  );
}
