import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5", className)} {...props} />;
}
