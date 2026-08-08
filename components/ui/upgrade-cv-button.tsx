import Link from "next/link";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function UpgradeCvButton({
  className,
  showBadge = true,
}: {
  className?: string;
  showBadge?: boolean;
}) {
  return (
    <Link
      href="/#upgrade-cv"
      className={cn("inline-flex flex-col items-center gap-2", className)}
    >
      <span className="inline-flex h-11 items-center justify-center rounded-full border-2 border-gray-900 bg-white px-8 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-900 hover:text-white">
        Upgrade a CV
      </span>
      {showBadge && (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-gray-900">
          <Zap className="h-3 w-3 fill-gray-900" />
          AI-powered
        </span>
      )}
    </Link>
  );
}
