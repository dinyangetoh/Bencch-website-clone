import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function DemoButton({ label = "Request a Demo" }: { label?: string }) {
  return (
    <Link className={buttonVariants()} href="/get-started">
      {label}
      <span aria-hidden="true" className="arrow">
        →
      </span>
    </Link>
  );
}
