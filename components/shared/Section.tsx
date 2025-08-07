import { ReactNode } from "react";
import Container from "./Container";

export default function Section({
  id,
  className = "",
  children,
}: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
