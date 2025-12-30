import type { ReactNode } from "react";
import { SiteFooter } from "../../../components/site-footer";

export default function BrandWithFooterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
