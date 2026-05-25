import type { Metadata } from "next";
import { AppProviders } from "@/shared/providers/app-providers";
import { appConfig } from "@/core/config/app.config";
import "./globals.css";

export const metadata: Metadata = {
  title: appConfig.name,
  description: "Modular commerce marketplace — ERP + multi-vendor plugins",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
