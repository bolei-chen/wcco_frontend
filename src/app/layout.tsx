import React, { type ReactNode } from "react";
import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "WCCO",
  description:
    "World Historic and Cultural Canal Cities Cooperation Organization (WCCO) · 世界运河历史文化城市合作组织 · 世界运河组织专家智库",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="app-body">{children}</body>
    </html>
  );
}

