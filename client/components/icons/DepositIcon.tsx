export function DepositIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g strokeWidth="0" />
      <g strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 50h100v80H50z" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="70" y="65" width="12" height="12" fill="currentColor" />
      <rect x="95" y="65" width="12" height="12" fill="currentColor" />
      <rect x="70" y="90" width="12" height="12" fill="currentColor" />
      <rect x="95" y="90" width="12" height="12" fill="currentColor" />
      <rect x="120" y="65" width="12" height="12" fill="currentColor" />
      <rect x="120" y="90" width="12" height="12" fill="currentColor" />
    </svg>
  );
}
