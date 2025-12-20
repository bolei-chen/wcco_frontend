import React, { type ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WCCO Homepage",
  description: "Prototype homepage",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

