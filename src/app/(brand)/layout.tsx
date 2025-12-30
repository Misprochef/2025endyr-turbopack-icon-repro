import type { ReactNode } from "react";
import { LogoBadge } from "../../components/logo-badge";
import { LogoOffset } from "../../components/logo-offset";

export default function BrandLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <LogoBadge />
      <LogoOffset>{children}</LogoOffset>
    </>
  );
}
