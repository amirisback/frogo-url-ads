export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" className="fill-[#0b7a53]" />
      <path
        d="M11 19.5C11 15.9101 13.9101 13 17.5 13H21.5"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M25 16.5C25 20.0899 22.0899 23 18.5 23H14.5"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="23.5" cy="13" r="3" fill="#C9F04F" />
      <circle cx="12.5" cy="23" r="2.25" fill="#FF9DBD" />
    </svg>
  );
}
