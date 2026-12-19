// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";

import "./globals.css";

export const metadata = {
  title: "CS2Trade",
  description: "Recommandations garder / vendre / trade-up pour ton inventaire CS2",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
