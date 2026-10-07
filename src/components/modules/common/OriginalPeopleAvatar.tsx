/** Reuse the exact portraits in the original People artwork without new assets. */
export function OriginalPeopleAvatar({
  person = "james",
  className = "",
}: {
  person?: "david" | "james" | "noah";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`original-people-avatar original-avatar-${person} ${className}`}
    />
  );
}
