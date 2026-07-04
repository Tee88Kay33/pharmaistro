type LogoProps = {
  className?: string;
  iconOnly?: boolean;
  variant?: "color" | "light";
};

export default function Logo({
  className = "",
  iconOnly = false,
  variant = "color",
}: LogoProps) {
  const textColor = variant === "light" ? "#ffffff" : "#0b4f6c";
  const dotColor = variant === "light" ? "#2fe6a6" : "#2fe6a6";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <g transform="rotate(45 20 20)">
          <path d="M9 15a5 5 0 0 1 5-5h4v20h-4a5 5 0 0 1-5-5z" fill="#0b4f6c" />
          <path d="M22 10h4a5 5 0 0 1 0 10h-4z" fill="#0e9594" />
          <path d="M22 20h4a5 5 0 0 1 0 10h-4z" fill="#0e9594" />
          <circle cx="26.5" cy="15" r="1.15" fill={dotColor} />
          <circle cx="30.5" cy="17.5" r="1.15" fill={dotColor} />
          <circle cx="26.5" cy="25" r="1.15" fill={dotColor} />
          <path
            d="M26.5 15 30.5 17.5 26.5 25"
            stroke={dotColor}
            strokeWidth="0.9"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      {!iconOnly && (
        <span
          className="text-xl font-bold tracking-tight"
          style={{ color: textColor }}
        >
          Pharmaistro
        </span>
      )}
    </span>
  );
}
