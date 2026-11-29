// CNW mark: a large C wrapping a seal-script style N (even stroke, rounded folds).
// Decorative next to the wordmark, so it is hidden from assistive tech.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="1 2 44 44"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M41 7.5H15Q5 7.5 5 17.5V30.5Q5 40.5 15 40.5H41" />
      <path d="M15 32.5V20.5a5 5 0 0 1 10 0V27.5a5 5 0 0 0 10 0V15.5" />
    </svg>
  );
}
