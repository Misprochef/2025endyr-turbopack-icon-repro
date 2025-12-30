import type { Metadata } from "next";
import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Icon Repro",
  icons: {
    icon: "/nested/icon-repro/icon.png",
    shortcut: "/nested/icon-repro/icon.png",
  },
};

export default function IconReproLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
