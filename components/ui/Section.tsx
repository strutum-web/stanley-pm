import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Props = {
  id?: string;
  className?: string;
  tone?: "ivory" | "white" | "navy" | "cream";
  containerClassName?: string;
  children: React.ReactNode;
};

const toneMap: Record<NonNullable<Props["tone"]>, string> = {
  ivory: "bg-ivory-50",
  white: "bg-white",
  cream: "bg-[color:var(--color-stone-soft)]",
  navy: "bg-navy-900 text-ivory-100",
};

export function Section({
  id,
  className,
  tone = "ivory",
  containerClassName,
  children,
}: Props) {
  return (
    <section
      id={id}
      className={cn("relative py-20 md:py-28", toneMap[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
