export function AreaIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g strokeWidth="0" />
      <g strokeLinecap="round" strokeLinejoin="round" />
      <rect x="40" y="50" width="120" height="100" fill="none" stroke="currentColor" strokeWidth="6" />
      <line x1="100" y1="50" x2="100" y2="150" stroke="currentColor" strokeWidth="4" />
      <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="4" />
      <circle cx="70" cy="75" r="5" fill="currentColor" />
      <circle cx="130" cy="75" r="5" fill="currentColor" />
      <circle cx="70" cy="125" r="5" fill="currentColor" />
      <circle cx="130" cy="125" r="5" fill="currentColor" />
    </svg>
  );
}
