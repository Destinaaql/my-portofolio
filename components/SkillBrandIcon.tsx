import { brandIconPaths } from "@/components/brandIconPaths";

export function SkillBrandIcon({
  iconKey,
  className = "w-6 h-6",
}: {
  iconKey: keyof typeof brandIconPaths | string;
  className?: string;
}) {
  const path = brandIconPaths[iconKey];
  if (!path) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}
