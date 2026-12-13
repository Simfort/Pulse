
type BadgeVariant = "success" | "danger" | "warning" | "neutral";

interface BadgeProps {
  children: React.ReactNode;
  variant: BadgeVariant;
}

const variants = {
  success: "text-[#8EAA86] bg-[#8EAA86]/10",
  danger: "text-[#C9786D] bg-[#C9786D]/10",
  warning: "text-[#D5A15C] bg-[#D5A15C]/10",
  neutral: "text-[#A49B8F] bg-[#A49B8F]/10",
};

export function Badge({ children, variant }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded-md text-[11px] font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
