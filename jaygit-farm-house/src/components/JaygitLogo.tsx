interface JaygitLogoProps {
  size?: number;
  variant?: 'light' | 'dark' | 'auto';
  showWordmark?: boolean;
  className?: string;
}

export function JaygitLogo({
  size = 40,
  variant = 'auto',
  showWordmark = true,
  className = '',
}: JaygitLogoProps) {
  const textClass =
    variant === 'light'
      ? 'text-[#F7F2E8]'
      : variant === 'dark'
        ? 'text-[#183D2B]'
        : 'text-[#183D2B] dark:text-[#F7F2E8]';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer heritage seal */}
        <circle cx="32" cy="32" r="30" fill="#183D2B" stroke="#D4AF67" strokeWidth="1.6" />
        {/* Rising golden sun & rays */}
        <circle cx="32" cy="21" r="7.5" fill="#D4AF67" />
        <path
          d="M32 9V11.5M20 15L22 16.5M44 15L42 16.5M17 22H19.5M44.5 22H47"
          stroke="#D4AF67"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Mango tree silhouettes */}
        <circle cx="17.5" cy="31.5" r="5" fill="#789461" />
        <rect x="16.8" y="34.5" width="1.5" height="5" fill="#C49A6C" />
        <circle cx="46.5" cy="31.5" r="5" fill="#789461" />
        <rect x="45.8" y="34.5" width="1.5" height="5" fill="#C49A6C" />
        {/* Countryside farmhouse */}
        <path d="M22 33L32 25.5L42 33H39.5V40H24.5V33H22Z" fill="#F7F2E8" />
        <path d="M20.5 33.4L32 24.5L43.5 33.4" stroke="#C49A6C" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="30" y="34.5" width="4" height="5.5" rx="0.6" fill="#183D2B" />
        {/* Terraced agricultural fields */}
        <path d="M8 44C18 39 30 39 40 42.5C47 45 53 43.5 56 41.5V49C51 55 42 59 32 59C21 59 12 53.5 8 44Z" fill="#789461" />
        <path d="M12 49.5C22 45.5 36 45 52 49.5C47 55.5 40 59 32 59C24 59 16.5 55.5 12 49.5Z" fill="#C49A6C" />
        <path d="M16 45.5C26 42.5 38 43 49 46" stroke="#F7F2E8" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
      </svg>
      {showWordmark && (
        <span className={`font-display text-xl font-semibold tracking-wide whitespace-nowrap leading-none ${textClass}`}>
          JAYGIT Farm House
        </span>
      )}
    </span>
  );
}
