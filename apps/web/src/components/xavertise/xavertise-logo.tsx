import { useId } from "react";

type XavertiseLogoProps = {
  /** "full" shows mark + wordmark, "icon" shows only the X mark. */
  variant?: "full" | "icon";
  /** "light" = dark text for light backgrounds, "dark" = white text for dark backgrounds. */
  tone?: "light" | "dark";
  /** Height of the X mark in pixels. */
  size?: number;
  className?: string;
};

/**
 * Official XAVERTISE logo. The X mark, proportions and gradient colours are
 * taken verbatim from the official website and must not be redesigned.
 */
export function XavertiseLogo({
  variant = "full",
  tone = "light",
  size = 32,
  className = "",
}: XavertiseLogoProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `xgrad-${rawId}`;
  const wordColor = tone === "dark" ? "text-white" : "text-slate-950";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label="XAVERTISE"
    >
      <svg
        viewBox="0 0 48 48"
        width={size}
        height={size}
        className="logo-mark shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2dd4bf" />
            <stop offset=".55" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#a3e635" />
          </linearGradient>
        </defs>
        <path
          d="M12 11 L36 37 M36 11 L12 37"
          stroke={`url(#${gradientId})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {variant === "full" && (
        <span
          className={`logo-word text-[1.05rem] font-extrabold tracking-[0.14em] ${wordColor}`}
          aria-hidden="true"
        >
          XAVER<span className="text-teal-500">TISE</span>
        </span>
      )}
    </span>
  );
}
