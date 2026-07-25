type GutFuelLogoProps = {
  compact?: boolean;
  className?: string;
};

export function GutFuelMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <span
      className={`gutfuel-logo-mark inline-flex shrink-0 items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="4 8 40 40" className="h-full w-full" fill="none">
        <path d="M7 27.5c4.2-4.1 29.8-4.1 34 0l-3 8.2c-8.3 5.4-19.7 5.4-28 0Z" fill="#17352d" stroke="#f7f2e9" strokeWidth=".8" />
        <path d="M8.8 27.4c5.1 3.4 25.3 3.4 30.4 0" stroke="#f7f2e9" strokeWidth="1.8" strokeLinecap="round" />

        <path d="M8.7 25.6c.4-7.2 4.5-12 10.1-11.6 4.6.4 6.5 5.1 5.2 11.7Z" fill="#638c55" />
        <path d="M13 24.7c2.3-3.9 5-6.6 8.6-8.6" stroke="#f7f2e9" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M16.4 21.1 13.5 19M18.9 18.6l-.8-3.1" stroke="#f7f2e9" strokeWidth="1" strokeLinecap="round" />

        <path d="M24.5 18.6c3.7-3.9 11.5-3.2 14 2.1 1 2 .7 4-.1 5.9H24.2c-1-2.7-.9-5.5.3-8Z" fill="#e6aa32" />
        <circle cx="28" cy="20" r="1" fill="#f7f2e9" />
        <circle cx="32" cy="18.8" r="1" fill="#f7f2e9" />
        <circle cx="35.5" cy="21.2" r="1" fill="#f7f2e9" />
        <circle cx="29.8" cy="24" r="1" fill="#f7f2e9" />
        <circle cx="34.3" cy="24.3" r="1" fill="#f7f2e9" />

        <path d="M17.8 28.3c2.2-5 6.7-7.4 11.2-5.8 3.1 1.1 5.1 3.3 6 6.1-4.8 2-12.4 2-17.2-.3Z" fill="#ef6655" />
      </svg>
    </span>
  );
}

export default function GutFuelLogo({ compact = false, className = "" }: GutFuelLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <GutFuelMark className={compact ? "h-10 w-10" : "h-12 w-12"} />
      <span className={`${compact ? "text-lg" : "text-xl md:text-2xl"} font-black tracking-[-0.045em] text-white`}>
        Gut<span style={{ color: "#ef6655" }}>Fuel</span>
      </span>
    </span>
  );
}
