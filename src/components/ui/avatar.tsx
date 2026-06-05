import { cn } from "@/lib/utils";

export default function Avatar({ className }: { className?: string }) {
  return <div className={cn("h-10 w-10 rounded-full bg-primary-light", className)} />;
}
