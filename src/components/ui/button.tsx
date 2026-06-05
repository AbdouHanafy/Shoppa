import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("button button-primary", className)} {...props} />;
}
