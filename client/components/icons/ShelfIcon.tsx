export function ShelfIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g strokeWidth="0" />
      <g strokeLinecap="round" strokeLinejoin="round" />
      <line x1="50" y1="60" x2="150" y2="60" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <line x1="50" y1="100" x2="150" y2="100" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <line x1="50" y1="140" x2="150" y2="140" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <line x1="60" y1="50" x2="60" y2="150" stroke="currentColor" strokeWidth="5" />
      <line x1="140" y1="50" x2="140" y2="150" stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}
