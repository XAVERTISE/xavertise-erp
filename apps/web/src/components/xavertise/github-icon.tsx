import { GitFork } from "lucide-react";

/**
 * GitHub link icon. lucide-react no longer ships brand icons,
 * so this wraps the generic fork glyph next to a "GitHub" label.
 */
export function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <GitFork className={className} aria-hidden="true" />;
}
