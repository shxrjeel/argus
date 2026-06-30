import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARGUS — Autonomous Treasury Operations",
  description:
    "Autonomous agent that evaluates AP invoices for early-pay opportunities, executes payments via Stripe Treasury, and retains 20% of captured spread as operating fee.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}