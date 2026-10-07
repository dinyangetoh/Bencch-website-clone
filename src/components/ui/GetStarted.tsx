import Link from "next/link";
import { destination } from "@/lib/utils";

export function GetStarted({
  variant = "",
  arrow = false,
}: {
  variant?: string;
  arrow?: boolean;
}) {
  return (
    <Link className={`button ${variant}`} href={destination("get-started")}>
      Get Started
      {arrow && (
        <span className="arrow" aria-hidden="true">
          →
        </span>
      )}
    </Link>
  );
}
