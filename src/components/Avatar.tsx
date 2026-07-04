const gradients = [
  "from-navy to-teal",
  "from-teal to-mint",
  "from-navy to-mint",
];

function getInitials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .filter((part) => /^[A-Z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export default function Avatar({ name, index = 0 }: { name: string; index?: number }) {
  const gradient = gradients[index % gradients.length];
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-sm font-bold text-white shrink-0`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}
