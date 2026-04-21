import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "outline" | "ghost";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

const variantClass: Record<Variant, string> = {
  primary: "btn btn-primary",
  gold: "btn btn-gold",
  outline: "btn btn-outline",
  ghost: "btn btn-ghost-dark",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  external,
  ...rest
}: CommonProps & {
  href: string;
  external?: boolean;
} & Omit<React.ComponentProps<typeof Link>, "href" | "children" | "className">) {
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cn(variantClass[variant], className)}
        {...(external || href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
